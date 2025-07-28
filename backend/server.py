# Simple backend for TNTJ Kanchi Blood
# Since we're using Firebase as the main database, this is just a placeholder
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="TNTJ Kanchi Blood API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "TNTJ Kanchi Blood API", "status": "running"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "TNTJ Kanchi Blood API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)