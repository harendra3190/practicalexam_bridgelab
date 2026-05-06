const Food = require("../models/Food");


// CREATE FOOD
exports.createFood = async (req, res) => {

    try {

        const food = await Food.create(req.body);

        res.status(201).json({
            success: true,
            message: "Food created successfully",
            food
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};



// GET ALL FOODS
exports.getFoods = async (req, res) => {

    try {

        const foods = await Food.find();

        res.status(200).json({
            success: true,
            foods
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// GET SINGLE FOOD
exports.getFoodById = async (req, res) => {

    try {

        const food = await Food.findById(req.params.id);

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        res.status(200).json({
            success: true,
            food
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// UPDATE FOOD
exports.updateFood = async (req, res) => {

    try {

        const food = await Food.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Food updated successfully",
            food
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};



// DELETE FOOD
exports.deleteFood = async (req, res) => {

    try {

        const food = await Food.findByIdAndDelete(req.params.id);

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Food deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// AVAILABLE FOODS
exports.getAvailableFoods = async (req, res) => {

    try {

        const foods = await Food.find({
            isAvailable: true
        });

        res.status(200).json({
            success: true,
            foods
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};