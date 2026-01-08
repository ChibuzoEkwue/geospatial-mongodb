import express from "express";
import dotenv from "dotenv";
// When importing files node in the node_modules add the extenstion such as .js or .ts etc
import { connectDB } from "./lib/db.ts";
import orderRouter from "./routes/order.ts";

// Load .env file
dotenv.config();
const app = express();

app.use(express.json());

// Connect to DB
connectDB();

const port = process.env.PORT || 3000;

app.use("/order", orderRouter);

app.get("/", (req, res) => {
	res.json({
		msg: "Hi there",
	});
});

app.listen(port, () => {
	console.log(`Running on ${port}`);
});
