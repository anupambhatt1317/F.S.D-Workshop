import express from "express";
import cors from "cors";
import connectDB from ".DB.js";

const app = express();


// =============================
// Middleware
// =============================

app.use(cors());
app.use(express.json());


// =============================
// Temporary users array
// =============================

const users = [];


// =============================
// Test Route
// =============================

app.get("/", (req, res) => {
    res.send("Backend is connected successfully!");
});


// =============================
// Signup Route
// =============================

app.post("/api/signup", (req, res) => {

    console.log("Signup data received:");
    console.log(req.body);

    const { name, email, password } = req.body;


    // Check fields
    if (!name || !email || !password) {

        return res.status(400).json({
            message: "All fields are required"
        });

    }


    // Check if user already exists
    const existingUser = users.find(
        (user) => user.email === email
    );


    if (existingUser) {

        return res.status(400).json({
            message: "User already exists"
        });

    }


    // Create user
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        password: password
    };


    // Save user
    users.push(newUser);


    console.log("User created:");
    console.log(newUser);


    // Send response
    res.status(201).json({
        message: "Signup successful",

        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        }
    });

});


// =============================
// Login Route
// =============================

app.post("/api/login", (req, res) => {

    console.log("Login data received:");
    console.log(req.body);

    const { email, password } = req.body;


    // Check fields
    if (!email || !password) {

        return res.status(400).json({
            message: "Email and password are required"
        });

    }


    // Find user
    const user = users.find(
        (user) => user.email === email
    );


    // User not found
    if (!user) {

        return res.status(401).json({
            message: "User not found"
        });

    }


    // Check password
    if (user.password !== password) {

        return res.status(401).json({
            message: "Incorrect password"
        });

    }


    // Login successful
    res.status(200).json({

        message: "Login successful",

        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }

    });

});


// =============================
// Start Server
// =============================

const startServer = async () => {

    try {

        // Connect to MongoDB
        await connectDB();

        // Start Express server
        app.listen(3000, () => {

            console.log(
                "Server is running on port number 3000"
            );

        });

    } catch (error) {

        console.log(
            "Server failed to start:",
            error.message
        );

    }

};

startServer();