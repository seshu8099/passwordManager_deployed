import mongoose from "mongoose";

const DatabaseConnection=async()=>{
    try {
        // Check if we already have a connection to the database
        if (mongoose.connection.readyState === 1) {
            console.log("Database is already connected, reusing existing connection.");
            return;
        }
        await mongoose.connect(process.env.MONGO_URL, {
            serverSelectionTimeoutMS: 5000 // Fail fast if the DB is not available
        });
        console.log("Database connected successfully.");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        throw new Error("Database connection failed"); // Throw error for Vercel to catch
    }
}

export default DatabaseConnection;