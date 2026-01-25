import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    passwordHash: string;
    role: 'admin' | 'manager' | 'engineer' | 'employee';
    team?: 'network' | 'app' | 'database' | 'security' | 'general';
    companyId: string;
    permissions: string[];
}

const UserSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'manager', 'engineer', 'employee'], default: 'employee' },
    team: { type: String, enum: ['network', 'app', 'database', 'security', 'general'] },
    companyId: { type: String, required: true },
    permissions: [{ type: String }],
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
