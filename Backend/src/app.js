import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import dreamRoutes from './routes/dreamRoutes.js';
import sleepRoutes from './routes/sleepRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/dreams', dreamRoutes);
app.use('/api/sleep', sleepRoutes);

export default app;
