import mongoose, { Schema, Document } from 'mongoose';

export interface ISLAPolicy {
    severity: 'critical' | 'high' | 'medium' | 'low';
    responseTime: number; // in minutes
    resolutionTime: number; // in minutes
}

export interface ICompany extends Document {
    name: string;
    departments: string[];
    slaPolicies: ISLAPolicy[];
    autoResolutionRules: Array<{
        category: string;
        enabled: boolean;
    }>;
}

const CompanySchema: Schema = new Schema({
    name: { type: String, required: true, unique: true },
    departments: [{ type: String }],
    slaPolicies: [{
        severity: { type: String, enum: ['critical', 'high', 'medium', 'low'], required: true },
        responseTime: { type: Number, required: true },
        resolutionTime: { type: Number, required: true }
    }],
    autoResolutionRules: [{
        category: { type: String },
        enabled: { type: Boolean, default: false }
    }]
}, { timestamps: true });

export default mongoose.model<ICompany>('Company', CompanySchema);
