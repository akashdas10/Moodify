const userModel = require('../models/user.model')
const blacklistModel = require('../models/blacklist.model')
const redis = require('../config/cache')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000
};

async function registerUser(req, res) {
    const { username, email, password } = req.body

    const isAlreadyRegistered = await userModel.findOne({
        $or: [
            {email},
            {username}
        ]
    })

    if(isAlreadyRegistered){
        return res.status(400).json({
            message: "User already registered"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    
    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    })

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username,
        }, 
        process.env.JWT_SECRET, 
        {
            expiresIn: '1d'
        }
    )

    res.cookie('token', token, cookieOptions)

    return res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

async function loginUser(req, res) {
    const { username, email, password } = req.body

    const user = await userModel.findOne({
        $or: [
            {email},
            {username}
        ]
    }).select('+password')

    if(!user){
        return res.status(400).json({
            message: "invalid credentials",
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password)

    if(!isPasswordCorrect){
        return res.status(400).json({
            message: "invalid credentials",
        })
    }

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username,
        }, 
        process.env.JWT_SECRET, 
        {
            expiresIn: '1d'
        }
    )

    res.cookie('token', token, cookieOptions)

    return res.status(201).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

async function getMe(req, res) {
    const user = await userModel.findById(req.user.id)
    res.status(200).json({
        message: "User found",
        user
    })
}

async function logoutUser(req, res) {
    const token = req.cookies.token
    
    res.clearCookie('token', {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax"
    })

    await redis.set(token, Date.now().toString(), 'EX', 60 * 60 * 24)

    res.status(200).json({
        message: "User logged out successfully"
    })
}

module.exports = {
    registerUser,
    loginUser,
    getMe,
    logoutUser
}