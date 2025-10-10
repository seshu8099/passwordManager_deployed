import dotenv from "dotenv"
dotenv.config()
import express from "express"
import DatabaseConnection from "./db/db.js";
import useRoute from "./Routes/userRoute.js"
import passwordRoute from './Routes/passwordRoute.js'
import cors from "cors"

const app=express();

// Establish database connection before defining routes
await DatabaseConnection();

//  middleware 
app.use(cors()); // Use cors with default settings
app.use(express.json());
app.use(express.urlencoded({extended: true}))

// route middleware
app.use("/pwm/api/user",useRoute)
app.use("/pwm/api/password",passwordRoute)
app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to the Password Manager API!</h1>");
});

// Export the app for Vercel's serverless environment
export default app;

// Start the server only when running locally (not on Vercel)
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
        console.log(`🚀 Server is running locally on http://localhost:${PORT}`);
    });
}
