import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema(
	{
		restaurantId: {
			type: Schema.Types.ObjectId,
			ref: "Restaurant",
			required: true,
		},
		branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
		customerName: { type: String, required: true },
		customerLocation: {
			type: { type: String, enum: ["Point"], required: true },
			coordinates: { type: [Number], required: true },
		},
		items: [
			{
				name: { type: String, required: true },
				quantity: { type: Number, required: true },
				price: { type: Number, required: true },
			},
		],
		status: {
			type: String,
			enum: ["pending", "confirmed", "preparing", "completed", "cancelled"],
			default: "pending",
		},
	},
	{ timestamps: true }
);

// Create 2dsphere index on customerLocation for geo queries
orderSchema.index({ customerLocation: "2dsphere" });

const Order = mongoose.model("Order", orderSchema);

export default Order
