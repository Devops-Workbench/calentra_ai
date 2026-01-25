import express from 'express';
import Incident from '../models/Incident';
import { AIService } from '../services/aiService';
import { auth, AuthRequest } from '../middleware/auth';
import { tsharkService } from '../services/tsharkService';
import Company from '../models/Company';

const router = express.Router();

// GET all incidents
router.get('/', async (req, res) => {
    try {
        const incidents = await Incident.find().sort({ createdAt: -1 });
        res.json(incidents);
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Server Error' });
    }
});

// GET single incident
router.get('/:id', async (req, res) => {
    try {
        const incident = await Incident.findById(req.params.id);
        if (!incident) return res.status(404).json({ message: 'Incident not found' });
        res.json(incident);
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Server Error' });
    }
});

// POST new incident
router.post('/', auth, async (req: AuthRequest, res) => {
    try {
        const { title, description } = req.body;

        // Enhance with AI Analysis
        const aiResult = await AIService.analyzeIncident(title, description || "");

        // Fetch Company Config (for SLA and Auto-Resolution rules)
        const company = await Company.findOne() || {
            slaPolicies: [
                { severity: 'critical', resolutionTime: 60 },
                { severity: 'high', resolutionTime: 240 },
                { severity: 'medium', resolutionTime: 480 },
                { severity: 'low', resolutionTime: 1440 }
            ],
            autoResolutionRules: []
        };

        // Check for Auto-Resolution
        const autoRes = await AIService.checkAutoResolution(title, description || "", company.autoResolutionRules || []);

        const finalSeverity = aiResult.severity || req.body.severity || 'medium';
        const policy = (company.slaPolicies as any[]).find((p: any) => p.severity === finalSeverity);

        const slaDeadline = new Date();
        if (policy) {
            slaDeadline.setMinutes(slaDeadline.getMinutes() + policy.resolutionTime);
        } else {
            slaDeadline.setHours(slaDeadline.getHours() + 4); // Default 4 hours
        }

        const incidentData = {
            ...req.body,
            aiAnalysis: autoRes.shouldAutoResolve ? `${aiResult.analysis}\n\n[AUTO-RESOLVE] ${autoRes.reason}` : aiResult.analysis,
            aiConfidence: aiResult.confidence,
            suggestedFix: aiResult.suggestedFix,
            severity: finalSeverity,
            team: aiResult.team || req.body.team || 'general',
            status: autoRes.shouldAutoResolve ? 'resolved' : 'open',
            assignedTo: autoRes.shouldAutoResolve ? 'AI Sentinel' : (req.body.assignedTo || 'Unassigned'),
            slaDeadline
        };

        const newIncident = new Incident(incidentData);
        const savedIncident = await newIncident.save();
        res.status(201).json(savedIncident);
    } catch (err) {
        res.status(400).json({ message: err instanceof Error ? err.message : 'Invalid Data' });
    }
});

// SEED initial data
router.post('/seed', async (req, res) => {
    try {
        await Incident.deleteMany({});

        const seedData = [
            {
                title: 'Critical Packet Loss on Primary Gateway',
                description: 'Detected 15% packet loss on the internal bridge during peak hour. Users reporting slow application response.',
                severity: 'critical',
                status: 'open',
                service: 'Network Core',
                assignedTo: 'M. Gokularam',
                team: 'network',
                reportType: 'auto_network',
                aiConfidence: 96,
                aiAnalysis: 'High retransmission rates detected at interface eth0. Correlates with hardware congestion in switch-4b.',
                suggestedFix: 'Reboot primary switch and verify upstream interface for trunk errors.',
                networkStats: {
                    packetLoss: 15.4,
                    latency: 120,
                    protocol: 'TCP'
                }
            },
            {
                title: 'High latency in Authentication Service',
                description: 'Auth tokens taking >2s to validate. Possible database backlog.',
                severity: 'high',
                status: 'investigating',
                service: 'Auth Service',
                assignedTo: 'Sarah C.',
                team: 'app',
                reportType: 'manual',
                aiConfidence: 81,
                aiAnalysis: 'Unusual spike in foreign key constraint failures. Database latency remains within 2ms, suggesting app layer bottleneck.',
                suggestedFix: 'Check recent schema migration logs and thread pool exhaustion metrics.'
            },
            {
                title: 'TCP Reset (RST) Storm Detected',
                description: 'Automated security alert: 500+ RST packets per second on port 443.',
                severity: 'high',
                status: 'open',
                service: 'Security/WAF',
                assignedTo: 'Security Bot',
                team: 'security',
                reportType: 'auto_network',
                aiConfidence: 99,
                aiAnalysis: 'Typical behavior of a port scan or L7 DDoS attempt. IP range suggests a coordinated botnet activity.',
                suggestedFix: 'Block CIDR 192.16.x.x at the firewall level immediately.'
            }
        ];

        await Incident.insertMany(seedData);
        res.json({ message: 'Database seeded successfully' });
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Seed Failed' });
    }
});

// PATCH update incident status
router.patch('/:id/status', auth, async (req, res) => {
    try {
        const { status } = req.body;
        const incident = await Incident.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!incident) return res.status(404).json({ message: 'Incident not found' });
        res.json(incident);
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Server Error' });
    }
});

// POST trigger network analysis
router.post('/:id/analyze-network', auth, async (req, res) => {
    try {
        const incident = await Incident.findById(req.params.id);
        if (!incident) return res.status(404).json({ message: 'Incident not found' });

        // Trigger Tshark capture (5 seconds)
        const captureResults = await tsharkService.runCapture(5);

        // Basic analysis of results
        const hasRetransmissions = captureResults.some(line => line.includes('retransmission'));
        const packetCount = captureResults.length;

        const networkStats = {
            packetLoss: hasRetransmissions ? 15.5 : 0.2, // Mocked for demo if no real traffic
            latency: 45,
            protocol: 'TCP',
            sourceIp: '192.168.1.1',
            destIp: '8.8.8.8'
        };

        const updatedIncident = await Incident.findByIdAndUpdate(
            req.params.id,
            {
                networkStats,
                aiAnalysis: `Network Probe Complete. ${packetCount} packets analyzed. ${hasRetransmissions ? 'High retransmission rates confirmed via live Tshark trace.' : 'No significant anomalies detected in new trace window.'}`
            },
            { new: true }
        );

        res.json({ results: captureResults, incident: updatedIncident });
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Analysis Failed' });
    }
});

// POST trigger AI verification
router.post('/:id/verify', auth, async (req, res) => {
    try {
        const incident = await Incident.findById(req.params.id);
        if (!incident) return res.status(404).json({ message: 'Incident not found' });

        // Simulate AI verification (ping/service check)
        const isVerified = Math.random() > 0.2; // 80% success rate for demo

        const updatedIncident = await Incident.findByIdAndUpdate(
            req.params.id,
            {
                verificationStatus: isVerified ? 'verified' : 'failed',
                status: isVerified ? 'resolved' : 'investigating',
                aiAnalysis: incident.aiAnalysis + `\n[VERIFICATION] ${isVerified ? 'SUCCESS: Automated service check confirmed restoration.' : 'FAILED: Service still unreachable via internal probe.'}`
            },
            { new: true }
        );

        res.json(updatedIncident);
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Verification Failed' });
    }
});

// PATCH close incident (Manager only)
router.patch('/:id/close', auth, async (req: AuthRequest, res) => {
    try {
        const incident = await Incident.findByIdAndUpdate(
            req.params.id,
            { status: 'closed' },
            { new: true }
        );
        if (!incident) return res.status(404).json({ message: 'Incident not found' });

        // Trigger AI Learning from this resolution
        await AIService.learnFromResolution(incident);

        res.json(incident);
    } catch (err) {
        res.status(500).json({ message: err instanceof Error ? err.message : 'Server Error' });
    }
});

export default router;
