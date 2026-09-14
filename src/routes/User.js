const express = require('express');
const router = express.Router();
const { createUser, loginUser, updateAvatar,  updateUserProfile, logoutUser, refreshToken } = require('../controllers/User');
const authMiddleware = require('../middleware/authmiddleware');
const  validate  = require('../middleware/validate');
const { registerSchema, loginSchema } = require('../validators/auth.validator');
const upload = require('../config/multer');


router.post('/register', validate(registerSchema), createUser);
router.post('/login', validate(loginSchema), loginUser);
router.put('/profile/avatar', authMiddleware, upload.single('avatar'), updateAvatar);
router.put('/profile', authMiddleware, updateUserProfile);
router.post('/refresh', refreshToken);
router.post('/logout', authMiddleware, logoutUser);

module.exports = router;
