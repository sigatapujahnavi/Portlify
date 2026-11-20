
import express from 'express';
import cors from 'cors';

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Health check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Portlify API is running successfully',
  });
});

export default app;
