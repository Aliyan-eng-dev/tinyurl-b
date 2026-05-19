import mongoose from "mongoose";

export const ConnectMongoDb = async () => {
    try {
        // Ensure process.env.MONGODB_URI is defined
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not defined in your .env file");
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB connected");

    } catch (err) {
        // This line now prints the actual error details sent by MongoDB or Node.js
        console.error("DB Connection error details:", err.message || err);
    }
};