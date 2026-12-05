from datetime import datetime, timedelta, timezone

class MockProvider:
    
    def get_candles(self, symbol: str, limit: int = 20):
        candles = []
        
        base_price = 1000.0
        current_time = datetime.now(timezone.utc)
        
        for i in range(limit):
            timestamp = current_time - timedelta(minutes=15 * (limit - i))
            
            open_price = base_price
            close_price = open_price + (i % 5 - 2) * 10
            
            high_price = max(open_price, close_price) + 15
            low_price = min(open_price, close_price) - 15
            
            candles.append({
                "symbol": symbol,
                "timestamp": timestamp.isoformat(),
                "open": open_price,
                "high": high_price,
                "low": low_price,
                "close": close_price,
                "volume": 10000 + (i * 500)
            })
            
            base_price = close_price
            
        return candles