const express = require('express');
const router = express.Router();
const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middlewares/auth.middleware');

//Add food item --> Protected with middlware
router.post('/', authMiddleware.authFoodPartnerMiddleware, foodController.createFood);

module.exports = router;