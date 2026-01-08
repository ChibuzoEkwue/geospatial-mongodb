import mongoose from "mongoose";

const branchSchema = new mongoose.Schema({
	restaurantId: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Restaurant",
		required: true,
	},
	name: { type: String, required: true },
	location: {
		type: { type: String, enum: ["Point"], required: true },
		coordinates: { type: [Number], required: true }, 
	},
	status: { type: String, enum: ["open", "closed"], default: "open" },
});

// Create a 2dsphere index for geospatial queries
branchSchema.index({ location: "2dsphere" });

const Branch = mongoose.model("Branch", branchSchema);

export default Branch