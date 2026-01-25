import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'aegisit_secret_key_123';

// REGISTER
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, companyId, role, team } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            passwordHash,
            companyId: companyId || 'DEFAULT-CORP',
            role: role || 'employee',
            team: team || 'general'
        });

        await newUser.save();

        // Create Token
        const token = jwt.sign({ userId: newUser._id, role: newUser.role }, JWT_SECRET, { expiresIn: '1d' });

        res.status(201).json({
            token,
            user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role, team: newUser.team, companyId: newUser.companyId }
        });

    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Server Error' });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid Credentials' });

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials' });

        const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

        res.json({
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role, team: user.team, companyId: user.companyId }
        });

    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Server Error' });
    }
});

export default router;
