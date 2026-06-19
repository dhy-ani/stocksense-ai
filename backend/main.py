from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os

load_dotenv()

# Loaded now, used from Day 2 onward
_api_key = os.getenv("ANTHROPIC_API_KEY")

app = FastAPI(
    title="StockSense AI",
    version="0.1.0",
    description="Research-backed stock claim verification — Day 1 scaffold",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost",
        "http://localhost:8000",
        "chrome-extension://*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TextPayload(BaseModel):
    text: str


class GenericPayload(BaseModel):
    text: str = ""


@app.get("/ping")
def ping():
    return {"status": "ok", "service": "StockSense AI"}


@app.post("/api/extract")
def extract(payload: TextPayload):
    return {
        "char_count": len(payload.text),
        "preview": payload.text[:200],
        "status": "received",
    }


@app.post("/api/detect-ticker")
def detect_ticker(payload: GenericPayload):
    return {"ticker": None, "status": "stub"}


@app.post("/api/analyze")
def analyze(payload: GenericPayload):
    return {"claims": [], "status": "stub"}


@app.post("/api/stats")
def stats(payload: GenericPayload):
    return {"stats": {}, "status": "stub"}


@app.post("/api/risk")
def risk(payload: GenericPayload):
    return {"risks": [], "status": "stub"}
