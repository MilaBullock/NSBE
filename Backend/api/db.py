from flask_pymongo import PyMongo
from flask import Flask
import logging
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# MongoDB is optional. Only the members and points routes need it; the
# scholarships scraper does not. Without MONGO_URI the app still starts, so a
# missing database setting can't take the whole API (and the site) down.
mongo = None
MONGO_URI = os.getenv("MONGO_URI")

if MONGO_URI:
    app.config["MONGO_URI"] = MONGO_URI
    mongo = PyMongo(app)
    # Never log the URI itself: it contains the database password.
    try:
        mongo.db.command("ping")
        logging.info("Connected to MongoDB")
    except Exception as e:
        logging.error(f"Failed to connect to MongoDB: {e}")
else:
    logging.warning("MONGO_URI is not set; /api/members and /api/points will return 503")
