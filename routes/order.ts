import { Router } from "express";
import Order from "../model/order.ts";
import { faker } from "@faker-js/faker";
import mongoose from "mongoose";
import Branch from "../model/branch.ts";
const route = Router();

// Create Order Route

route.post("/", async (req, res) => {
	try {
		const { name, items, resturantId } = req.body;
		// resturantId just copy the id of the resturant from your database

		// this would give us a random location within the area where our brnaches are
		// ideally this would be gotten from the user
		const [lat, lng] = faker.location.nearbyGPSCoordinate({
			origin: [6.428830345078464, 3.4295697420566817],
			radius: 20,
			isMetric: true,
		});

		// STEP 1
		// Find the closes branch to where the user is located
		const closeBranch = await Branch.aggregate([
			{
				$geoNear: {
					near: {
						type: "Point",
						coordinates: [lng, lat],
					},
					distanceField: "distanceInMeters",
					spherical: true,
					query: {
						restaurantId: new mongoose.Types.ObjectId(resturantId),
						status: "open",
					},
				},
			},
			{
				// Convert meters → kilometers
				$addFields: {
					distanceInKm: {
						$round: [{ $divide: ["$distanceInMeters", 1000] }, 2],
					},
				},
			},
			{ $limit: 1 },
		]);

		// STEP 2
		const order = await Order.create({
			restaurantId: resturantId,
			branchId: closeBranch?.[0]?._id,
			customerName: name,
			customerLocation: {
				type: "Point",
				coordinates: [lng, lat],
			},
			items: items,
		});

		res.json(order);
	} catch (error) {
		res.status(404).json({ err: "something went bad" });
	}
});

// GET Orders to a branch
route.get("/:id", async (req, res) => {
	try {
		const { id } = req.params;
		// branch orders
		const orders = await Order.find({ branchId: id });
		res.status(200).json(orders);
	} catch (error) {
		res.status(404).json({ err: "something went bad" });
	}
});
export default route;

// TODO: use payment webhook to update order from pending to confirmed