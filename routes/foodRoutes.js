const express = require("express");

const router = express.Router();

const {
    createFood,
    getFoods,
    getFoodById,
    updateFood,
    deleteFood,
    getAvailableFoods
} = require("../controllers/foodController");


// CREATE FOOD
router.post("/foods", createFood);


// GET ALL FOODS
router.get("/foods", getFoods);


// AVAILABLE FOODS
router.get("/foods/available", getAvailableFoods);


// GET SINGLE FOOD
router.get("/foods/:id", getFoodById);


// UPDATE FOOD
router.put("/foods/:id", updateFood);


// DELETE FOOD
router.delete("/foods/:id", deleteFood);


module.exports = router;