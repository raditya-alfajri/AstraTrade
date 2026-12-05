
from fastapi import APIRouter, Query, HTTPException
from app.providers.mock_provider import MockProvider

router = APIRouter()

provider = MockProvider()


@router.get("/candles")
def get_market_candles(
    symbol: str = Query(default="BBCA", description="Kode saham"),
    limit: int = Query(default=20, ge=1, le=100)
):
    try:
        data = provider.get_candles(symbol.upper(), limit)

        return {
            "status": "success",
            "symbol": symbol.upper(),
            "timeframe": "15m",
            "total": len(data),
            "data": data
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
