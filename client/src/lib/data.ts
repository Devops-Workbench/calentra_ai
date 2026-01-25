export const MOCK_INCIDENTS = [
    {
        id: 'INC-2049',
        title: 'Database connection timeout in region us-east-1',
        severity: 'critical',
        status: 'open',
        service: 'Payment Gateway',
        assignedTo: 'M. Gokularam',
        timeCreated: '15 mins ago',
        slaBreachIn: '45 mins',
        aiConfidence: 94,
        aiAnalysis: 'Dependency graph correlation suggests high load on RDS instance due to recent deployment of service `payment-v2`.',
        suggestedFix: 'Rollback `payment-v2` deployment or scale up RDS read replicas.',
        auditLog: [
            { time: '10:00 AM', event: 'Alert triggered by CloudWatch' },
            { time: '10:01 AM', event: 'AI Analysis completed' },
            { time: '10:05 AM', event: 'Assigned to On-Call Engineer' }
        ]
    },
    {
        id: 'INC-2048',
        title: 'High latency in Authentication Service',
        severity: 'high',
        status: 'investigating',
        service: 'Auth Service',
        assignedTo: 'Sarah C.',
        timeCreated: '1 hr ago',
        slaBreachIn: '2 hrs',
        aiConfidence: 81,
        aiAnalysis: 'Unusual spike in foreign key constraint failures.',
        suggestedFix: 'Check recent schema migration logs.',
        auditLog: []
    },
    {
        id: 'INC-2047',
        title: 'Frontend assets returning 404',
        severity: 'medium',
        status: 'resolved',
        service: 'CDN',
        assignedTo: 'Auto-Bot',
        timeCreated: '3 hrs ago',
        slaBreachIn: '-',
        aiConfidence: 99,
        aiAnalysis: 'CDN cache invalidation failed.',
        suggestedFix: 'Purge CDN cache for /assets path.',
        auditLog: []
    },
];
