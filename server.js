require('dotenv').config();
const express   = require('express');
const cors      = require('cors');
const Anthropic = require('@anthropic-ai/sdk');
const { matchPattern } = require('./patterns');

const app    = express();
const client = new Anthropic();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ reply: 'No message received.' });
  }

  // Check predefined patterns first (instant response)
  const patternReply = matchPattern(message);
  if (patternReply) {
    return res.json({ reply: patternReply, source: 'pattern' });
  }

  // Use Claude AI for everything else (generative)
  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      system: `You are SmartBot, a helpful and friendly website chatbot.
               Keep answers short (2-3 sentences).
               Be professional but warm.
               Built for CodeAlpha Cloud Computing Internship Task 4.`,
      messages: [...history, { role: 'user', content: message }]
    });

    return res.json({
      reply: response.content[0].text,
      source: 'ai'
    });

  } catch (error) {
    console.error('Error:', error.message);
    return res.status(500).json({
      reply: '⚠️ Something went wrong. Please try again!',
      source: 'error'
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ SmartBot running → http://localhost:${PORT}`);
});
