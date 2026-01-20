require('dotenv').config();
const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

async function registerUser(req, res) {
    const {fullName, email, password} = req.body;

    //Check if user already exists
    const isUserAlreadyExists = await userModel.findOne({email});
    if(isUserAlreadyExists){
        res.status(400).json({
            message: "User already exists"
        });
        return;
    }
    
    //hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //create user
    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({
        id: user._id,
    }, JWT_SECRET);
    res.cookie("token", token);

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    });
}

async function loginUser(req, res){
    const {email, password} = req.body;

    //Check if user exists
    const user = await userModel.findOne({email});
    if(!user){
        res.status(400).json({
            message: "Invalid email or password"
        });
        return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        res.status(400).json({
            message: "Invalid email or password"
        });
        return;
    }

    const token = jwt.sign({
        id: user._id,
    }, JWT_SECRET);
    res.cookie("token", token);

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    });
}

async function logoutUser(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}

async function registerFoodPartner(req, res) {
    const {name, email, password} = req.body;

    //Check if food partner already exists
    const isFoodPartnerAlreadyExists = await foodPartnerModel.findOne({email});
    if(isFoodPartnerAlreadyExists){
        res.status(400).json({
            message: "Food Partner already exists"
        });
        return;
    }

    //hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //create food partner
    const foodPartner = await foodPartnerModel.create({
        name,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({
        id: foodPartner._id,
    }, JWT_SECRET);
    res.cookie("token", token);

    res.status(201).json({
        message: "Food Partner registered successfully",
        foodPartner: {
            id: foodPartner._id,
            email: foodPartner.email,
            name: foodPartner.name
        }
    });

}

async function loginFoodPartner(req, res){
    // Implementation for food partner login
    const {email, password} = req.body;

    //Check if food partner exists
    const foodPartner = await foodPartnerModel.findOne({email});
    if(!foodPartner){
        res.status(400).json({
            message: "Invalid email or password"
        });
        return;
    }
    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);
    if(!isPasswordValid){
        res.status(400).json({
            message: "Invalid email or password"
        });
        return;
    }
    const token = jwt.sign({
        id: foodPartner._id,
    }, JWT_SECRET);
    res.cookie("token", token);
    res.status(200).json({
        message: "Food Partner logged in successfully",
        foodPartner: {
            id: foodPartner._id,
            email: foodPartner.email,
            name: foodPartner.name
        }
    });
}

async function logoutFoodPartner(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message: "Food Partner logged out successfully"
    });
}

module.exports = { registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner };