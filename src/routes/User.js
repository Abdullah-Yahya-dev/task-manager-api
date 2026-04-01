const express = require('express');
const router = express.Router();
const { createUser, loginUser } = require('../controllers/User');
const authMiddleware = require('../middleware/authmiddleware');


router.post('/register', createUser);
router.post('/login', loginUser);

router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json({ message: 'User profile', user });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
