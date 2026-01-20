const foodModel = require('../models/fooditem.model');

async function createFood(req, res){
    console.log("Data from middleware", req.foodPartner);

    return;
}

module.exports = { createFood };