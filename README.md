# AstraTrade AI

**AI-Powered Financial Market Analysis Platform**

AstraTrade AI is an AI-powered financial market analysis platform designed to monitor financial markets, analyze price movements, and generate data-driven market insights using Machine Learning and Technical Analysis.

The project is developed as a standalone web application, with future plans to support integration with trading platforms through their official APIs.

> **Development Status:** Early Development (MVP)

## Key Features

- Market price monitoring.
- Candlestick market data visualization.
- Technical indicators (EMA, RSI, MACD, Bollinger Bands).
- Machine Learning-based market analysis.
- AI-generated market insights.
- Risk-aware market signals.
- Historical market data analysis.
- Backtesting and paper trading.

*Some features are planned and have not yet been implemented.*

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, TypeScript, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas, NumPy |
| API Documentation | Swagger UI |

## Project Architecture

```text
AstaTrade-AI/
│
├── frontend/          # Next.js application
│
├── backend/           # FastAPI application
│   ├── app/
│   │   ├── api/
│   │   │   └── market.py
│   │   ├── providers/
│   │   │   └── mock_provider.py
│   │   └── main.py
│   │
│   ├── tests/
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Python 3.10+
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd AstaTrade-AI
```

### 2. Run Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment (Windows PowerShell):

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the development server:

```bash
uvicorn app.main:app --reload
```

Backend will be available at:

- API: http://127.0.0.1:8000
- Swagger UI: http://127.0.0.1:8000/docs

### 3. Run Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Frontend will be available at:

http://localhost:3000

## Current Development Progress

- [x] Initialize Next.js frontend.
- [x] Initialize FastAPI backend.
- [x] Configure Python virtual environment.
- [x] Create health check endpoint.
- [x] Implement initial MockProvider.
- [x] Create market candlestick endpoint.
- [ ] Connect frontend with backend.
- [ ] Integrate PostgreSQL.
- [ ] Implement technical indicators.
- [ ] Develop Machine Learning models.
- [ ] Build market analysis dashboard.
- [ ] Implement backtesting and paper trading.
- [ ] Integrate authorized real-time market data provider.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/market/candles` | Retrieve simulated candlestick data |

Example request:

```http
GET /api/v1/market/candles?symbol=BBCA&limit=20
```

## Development Notes

AstraTrade AI currently uses simulated market data through MockProvider. Real market data integration will be implemented after evaluating data provider availability, API access, and licensing requirements.

The system is initially designed for market monitoring, analysis, backtesting, and paper trading. It does not execute live trading orders.

## Disclaimer

AstraTrade AI is a software development project intended for educational and analytical purposes. Its outputs are not guaranteed to be accurate and should not be interpreted as guaranteed financial returns or personalized investment recommendations.

## License

License has not been selected yet.
