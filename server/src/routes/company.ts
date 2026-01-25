import express from 'express';
import Company from '../models/Company';
import { auth, AuthRequest } from '../middleware/auth';

const router = express.Router();

// GET company config
router.get('/', auth, async (req, res) => {
    try {
        let company = await Company.findOne();
        if (!company) {
            // Create default for demo
            company = new Company({
                name: 'Aegis Global',
                departments: ['IT', 'Network', 'App Support', 'Security'],
                slaPolicies: [
                    { severity: 'critical', responseTime: 15, resolutionTime: 60 },
                    { severity: 'high', responseTime: 30, resolutionTime: 240 },
                    { severity: 'medium', responseTime: 60, resolutionTime: 480 },
                    { severity: 'low', responseTime: 120, resolutionTime: 1440 }
                ]
            });
            await company.save();
        }
        res.json(company);
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Server Error' });
    }
});

// UPDATE company config (Admin only)
router.patch('/', auth, async (req: AuthRequest, res) => {
    try {
        // In a real app, we'd check if (req.user.role === 'admin')
        const updated = await Company.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err instanceof Error ? err.message : 'Invalid Data' });
    }
});

export default router;
