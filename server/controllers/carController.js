const Car = require('../models/CarSchema');

// @desc    Get all active cabs
// @route   GET /api/cabs
// @access  Public
const getCabs = async (req, res) => {
  try {
    const cabs = await Car.find();
    res.json(cabs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Seed initial cabs data
// @route   POST /api/cabs/seed
// @access  Public
const seedCabs = async (req, res) => {
    try {
        const initialCabs = [
            {drivername:"Rahul", carname:"Swift", cartype: "Hatchback", price:"200", carno: "UP16 AB 1234"},
            {drivername:"Amit", carname:"WagonR", cartype: "Hatchback", price:"180", carno: "DL1C XY 4567"},
            {drivername:"Karan", carname:"Innova", cartype: "SUV", price:"400", carno: "MH02 BZ 9876"},
            {drivername:"Priya", carname:"Honda City", cartype: "Sedan", price:"300", carno: "KA01 MN 5678"}
        ];
        
        // Clear existing cabs to avoid duplicates if seed is called multiple times
        await Car.deleteMany({}); 
        
        const createdCabs = await Car.insertMany(initialCabs);
        res.status(201).json({message: "Cabs seeded successfully", cabs: createdCabs});

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
}

const autoSeedCabs = async () => {
    try {
        const count = await Car.countDocuments();
        if (count === 0) {
            const initialCabs = [
                {drivername:"Rahul", carname:"Swift", cartype: "Hatchback", price:"200", carno: "UP16 AB 1234"},
                {drivername:"Amit", carname:"WagonR", cartype: "Hatchback", price:"180", carno: "DL1C XY 4567"},
                {drivername:"Karan", carname:"Innova", cartype: "SUV", price:"400", carno: "MH02 BZ 9876"},
                {drivername:"Priya", carname:"Honda City", cartype: "Sedan", price:"300", carno: "KA01 MN 5678"}
            ];
            await Car.insertMany(initialCabs);
            console.log("Sample cabs auto-seeded safely.");
        }
    } catch (error) {
        console.error("Failed to seed cabs auto", error);
    }
}

module.exports = {
  getCabs,
  seedCabs,
  autoSeedCabs
};
