const User = require('../models/User');
const jwt = require('jsonwebtoken');
const createUser = async (req, res, next) => {
    try {
        console.log("Creating user with data:", req.body);
        const user = await User.create(req.body);
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(201).json({ user: { id: user._id, email: user.email }, token });
    } catch (error) {
        next(error);
    }
};  


const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ user: { id: user._id, email: user.email }, token, message: 'Login successful' });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createUser,
    loginUser
};
