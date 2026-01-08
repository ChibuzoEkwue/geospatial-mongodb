import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import Restaurant from "../model/restaurant.ts";
import Branch from "../model/branch.ts";
import Order from "../model/order.ts";
import dotenv from "dotenv";
import { connectDB } from "./db.ts";

dotenv.config();
// Random branch locations
const branchCities = [
	"Lekki",
	"Victoria Island",
	"Oriwu",
	"Ikota",
	"Eko Hotel & Suites",
];

async function main() {
	//connect to DB

	await connectDB();
	// Clear existing data
	await Restaurant.deleteMany({});
	await Branch.deleteMany({});
	await Order.deleteMany();

	// Create a restaurant
	const restaurant = await Restaurant.create({ name: "Food Chow" });
	console.log("Created restaurant:", restaurant.name);

	// Create branches near the central coordinate
	for (let i = 0; i < branchCities.length; i++) {
		// Faker returns [lat, lng]
		const [lat, lng] = faker.location.nearbyGPSCoordinate({
			origin: [6.428830345078464, 3.4295697420566817],
			radius: 20,
			isMetric: true,
		});

		const branch = await Branch.create({
			restaurantId: restaurant._id,
			name: `${restaurant.name} - ${branchCities[i]}`,
			location: {
				type: "Point",
				coordinates: [lng, lat], // MongoDB expects [lng, lat]
			},
			status: "open",
		});

		console.log("Created branch:", branch.name, branch.location?.coordinates);
	}

	console.log("Seed complete!");
	await mongoose.disconnect();
}

main().catch(console.error);
