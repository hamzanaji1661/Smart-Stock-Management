from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import py_eureka_client.eureka_client as eureka_client
import contextlib
import uvicorn
import datetime
import logging

# Configure Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Eureka Configuration
EUREKA_SERVER = "http://localhost:8761/eureka/"
APP_NAME = "ai-service"
INSTANCE_PORT = 8000

@contextlib.asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Registering with Eureka...")
    try:
        await eureka_client.init_async(eureka_server=EUREKA_SERVER,
                                       app_name=APP_NAME,
                                       instance_port=INSTANCE_PORT,
                                       instance_host="localhost",
                                       instance_ip="127.0.0.1")
        logger.info("Registration successful")
    except Exception as e:
        logger.error(f"Failed to register with Eureka: {e}")
    yield

app = FastAPI(lifespan=lifespan)

class PredictionRequest(BaseModel):
    days_in_future: int = 7

@app.post("/predict")
def predict_sales(request: PredictionRequest):
    try:
        logger.info(f"Received prediction request for {request.days_in_future} days")
        
        # Defensive Check: Validate input
        if request.days_in_future < 1:
            raise HTTPException(status_code=400, detail="Days in future must be positive")

        today = datetime.date.today()
        
        # Mock Logic with Defensive Checks
        # In a real app, this would query the DB. We simulate data availability.
        
        predictions = [
            {
                "productId": 1,
                "predictedStockOutDate": (today + datetime.timedelta(days=5)).isoformat(),
                "recommendedReorderQuantity": 50,
                "confidenceScore": 0.85
            },
            {
                "productId": 2,
                "predictedStockOutDate": (today + datetime.timedelta(days=12)).isoformat(),
                "recommendedReorderQuantity": 20,
                "confidenceScore": 0.92
            },
            {
                "productId": 5,
                "predictedStockOutDate": (today + datetime.timedelta(days=2)).isoformat(),
                "recommendedReorderQuantity": 15,
                "confidenceScore": 0.65
            }
        ]
        
        if not predictions:
            # Handle empty data case
            return []

        logger.info("Prediction successful")
        return predictions

    except HTTPException as e:
        raise e
    except Exception as e:
        logger.error(f"Internal Error in predict_sales: {e}")
        # Return a safe 500 equivalent or fallback
        raise HTTPException(status_code=500, detail="Internal AI Service Error")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=INSTANCE_PORT)
