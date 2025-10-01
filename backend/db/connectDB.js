import mongoose from "mongoose";

export const connectDB = async () => {
	try {
		console.log("Attempting to connect to MongoDB...");
		console.log("mongo_uri: ", process.env.MONGO_URI);

		const conn = await mongoose.connect(process.env.MONGO_URI, {
			serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
		});

		console.log(`MongoDB Connected: ${conn.connection.host}`);
	} catch (error) {
		console.log("Error connection to MongoDB: ", error.message);

		// More detailed error info
		if (error.name === 'MongooseServerSelectionError') {
			console.log("This is typically caused by:");
			console.log("1. IP not whitelisted in MongoDB Atlas");
			console.log("2. Incorrect connection string");
			console.log("3. Network/firewall issues");
		}

		process.exit(1); // 1 is failure, 0 status code is success
	}
};
