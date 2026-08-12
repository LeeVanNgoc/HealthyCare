import express, { Router } from "express";
const doctor = require('./server/api/Doctor/customer.route');
const customer = require('./server/api/Customer/customer.route');
import dotenv from "dotenv";
const otp = require('./server/api/Otp/customer.route');
dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

module.exports = Router;

