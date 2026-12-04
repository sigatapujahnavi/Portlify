
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes.js';
import resumeRoutes from './routes/resume.routes.js';
import portfolioRoutes from './routes/portfolio.routes.js';
import templateRoutes from './routes/template.routes.js';

const app = express();


// Global middleware
app.use(cors());
app.use(express.json());


//routes
app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/templates', templateRoutes);

// Health check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Portlify API is running successfully',
  });
});

export default app;
