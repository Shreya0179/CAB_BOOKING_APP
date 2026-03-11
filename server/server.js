const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db/config");
const { autoSeedCabs } = require("./controllers/carController");

// Route imports
const userRoutes = require("./routes/userRoutes");
const carRoutes = require("./routes/carRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB().then(() => {
    autoSeedCabs();
});

app.use("/api/users", userRoutes);
app.use("/api/cabs", carRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req,res)=>{
    res.send("Ucab Backend Running");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});