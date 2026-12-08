"use client";

import { useCallback, useEffect, useState } from "react";

interface Candle {
  symbol: string;
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface MarketCandlesResponse {
  status: string;
  symbol: string;
  timeframe: string;
  total: number;
  data: Candle[];
}

const DEFAULT_SYMBOL = "BBCA";
const DEFAULT_LIMIT = 20;
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const priceFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const volumeFormatter = new Intl.NumberFormat("en-US");

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

const REQUEST_TIMEOUT_MS = 10000;

async function requestMarketCandles(): Promise<MarketCandlesResponse> {
  const url = `${API_BASE_URL}/api/v1/market/candles?symbol=${encodeURIComponent(
    DEFAULT_SYMBOL
  )}&limit=${DEFAULT_LIMIT}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return await response.json();
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error(
        `Request timed out after ${REQUEST_TIMEOUT_MS / 1000}s. Ensure the backend is running at ${API_BASE_URL}.`
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export default function Home() {
  const [marketData, setMarketData] = useState<MarketCandlesResponse | null>(
    null
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleRefresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const payload = await requestMarketCandles();
      setMarketData(payload);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load market data from the backend.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    requestMarketCandles()
      .then((payload) => {
        if (!isActive) return;
        setMarketData(payload);
        setError(null);
      })
      .catch((err) => {
        if (!isActive) return;
        const message =
          err instanceof Error
            ? err.message
            : "Unable to load market data from the backend.";
        setError(message);
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const candles = marketData?.data ?? [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight text-white">
                AstraTrade AI
              </h1>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                Simulated Data (MockProvider)
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              OHLCV market candle feed from FastAPI backend
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleRefresh()}
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Refreshing..." : "Refresh"}
          </button>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Symbol
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-white">
              {marketData?.symbol ?? DEFAULT_SYMBOL}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Timeframe
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-white">
              {marketData?.timeframe ?? "—"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Total Candles
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-white">
              {marketData ? marketData.total : "—"}
            </p>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50">
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-200">
              Market Candles
            </h2>
            {marketData && !isLoading && !error && (
              <span className="text-xs text-slate-400">
                Showing {candles.length} of {marketData.total} records
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-700 border-t-emerald-400" />
              <p className="text-sm text-slate-400">
                Loading market candles...
              </p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
              <p className="text-sm font-medium text-rose-400">
                Failed to fetch market data
              </p>
              <p className="max-w-md text-xs text-slate-400">{error}</p>
              <button
                type="button"
                onClick={() => handleRefresh()}
                className="mt-1 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
              >
                Retry
              </button>
            </div>
          ) : candles.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
              <p className="text-sm font-medium text-slate-300">
                No market candle data available
              </p>
              <p className="text-xs text-slate-500">
                The backend returned an empty dataset for{" "}
                {marketData?.symbol ?? DEFAULT_SYMBOL}.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/90 text-xs font-medium uppercase tracking-wider text-slate-400">
                    <th className="px-5 py-3">Timestamp</th>
                    <th className="px-5 py-3 text-right">Open</th>
                    <th className="px-5 py-3 text-right">High</th>
                    <th className="px-5 py-3 text-right">Low</th>
                    <th className="px-5 py-3 text-right">Close</th>
                    <th className="px-5 py-3 text-right">Volume</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 font-mono tabular-nums">
                  {candles.map((candle) => {
                    const isBullish = candle.close >= candle.open;
                    return (
                      <tr
                        key={candle.timestamp}
                        className="transition-colors hover:bg-slate-800/40"
                      >
                        <td className="whitespace-nowrap px-5 py-3 text-slate-300">
                          {formatTimestamp(candle.timestamp)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3 text-right text-slate-200">
                          {priceFormatter.format(candle.open)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3 text-right text-slate-200">
                          {priceFormatter.format(candle.high)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3 text-right text-slate-200">
                          {priceFormatter.format(candle.low)}
                        </td>
                        <td
                          className={`whitespace-nowrap px-5 py-3 text-right font-medium ${
                            isBullish ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {priceFormatter.format(candle.close)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3 text-right text-slate-300">
                          {volumeFormatter.format(candle.volume)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
