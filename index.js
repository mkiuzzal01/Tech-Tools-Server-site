const express = require("express");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const stripe = require("stripe")(process.env.PAYMENT_SECRET);
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 5000;

// middleware
app.use(cors(
  {
    origin: [
      "http://localhost:5173",
      "tech-tools-f4a05.web.app",
      "tech-tools-f4a05.firebaseapp.com"
    ]
  }
));
app.use(express.json());

