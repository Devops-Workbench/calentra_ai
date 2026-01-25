import mongoose, { Schema, Document } from 'mongoose';

export interface IIncident extends Document {
    title: string;
    description: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
    status: 'open' | 'investigating' | 'resolved' | 'closed' | 'pending_verification';
    service: string;
    assignedTo?: string;
    reportedBy?: string;
    aiConfidence: number;
    aiAnalysis: string;
    suggestedFix: string;
    reportType: 'manual' | 'auto_network' | 'auto_system';
    team: 'network' | 'app' | 'database' | 'security' | 'general';
    slaDeadline?: Date;
    verificationStatus: 'none' | 'pending' | 'verified' | 'failed';
    resolutionSteps: string[];
    networkStats?: {
        packetLoss?: number;
        latency?: number;
        sourceIp?: string;
        destIp?: string;
        protocol?: string;
    };
    createdAt: Date;
}

const IncidentSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    severity: { type: String, enum: ['critical', 'high', 'medium', 'low'], default: 'medium' },
    status: { type: String, enum: ['open', 'investigating', 'resolved', 'closed', 'pending_verification'], default: 'open' },
    service: { type: String, required: true },
    assignedTo: { type: String, default: 'Unassigned' },
    reportedBy: { type: String },
    aiConfidence: { type: Number, default: 0 },
    aiAnalysis: { type: String },
    suggestedFix: { type: String },
    reportType: { type: String, enum: ['manual', 'auto_network', 'auto_system'], default: 'manual' },
    team: { type: String, enum: ['network', 'app', 'database', 'security', 'general'], default: 'general' },
    slaDeadline: { type: Date },
    verificationStatus: { type: String, enum: ['none', 'pending', 'verified', 'failed'], default: 'none' },
    resolutionSteps: [{ type: String }],
    networkStats: {
        packetLoss: { type: Number },
        latency: { type: Number },
        sourceIp: { type: String },
        destIp: { type: String },
        protocol: { type: String }
    }
}, { timestamps: true });

export default mongoose.model<IIncident>('Incident', IncidentSchema);
