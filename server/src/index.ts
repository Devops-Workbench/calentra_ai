import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
  res.send('AegisIT Server is running');
});

import incidentRoutes from './routes/incidents';
import companyRoutes from './routes/company';
import authRoutes from './routes/auth';
import { tsharkService } from './services/tsharkService';

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aegisit';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected to ' + MONGO_URI);
    // Optionally start monitoring on boot (or wait for admin trigger)
    // tsharkService.startMonitoring(); 
  })
  .catch(err => console.error('MongoDB Connection Error:', err));

app.use('/api/incidents', incidentRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
