import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { vedicAstroService } from './services/vedicAstroService.js';
import { chatbotService } from './services/chatbotService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  try {
    const { message, userProfile } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await chatbotService.processMessage(message, userProfile);
    res.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/horoscope', async (req, res) => {
  try {
    const { birthData } = req.body;
    const horoscope = await vedicAstroService.getHoroscope(birthData);
    res.json(horoscope);
  } catch (error) {
    console.error('Horoscope error:', error);
    res.status(500).json({ error: 'Failed to get horoscope' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});