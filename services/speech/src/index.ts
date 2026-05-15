import express from 'express';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'healthy', service: 'speech' }));

// ── Speech-to-Text (Whisper/wav2vec2 adapter) ─
app.post('/speech/transcribe', async (req, res) => {
  // Adapter pattern: swap between Azure Speech SDK, Whisper, wav2vec2
  const provider = req.query.provider ?? 'whisper';
  console.log(`[speech] transcribing with provider: ${provider}`);

  // Placeholder: actual implementation would load the model and process audio
  res.json({
    success: true,
    data: {
      recognizedText: 'transcription placeholder',
      confidence: 0.95,
      languageCode: 'en-US',
      provider,
    },
  });
});

// ── Text-to-Speech (for reference playback) ──
app.post('/speech/synthesize', async (req, res) => {
  const { text, language } = req.body;
  console.log(`[speech] synthesizing: "${text}" in ${language ?? 'en-US'}`);

  res.json({
    success: true,
    data: { audioUrl: null, durationMs: 0, text },
  });
});

const PORT = process.env.SPEECH_PORT ?? 4003;
app.listen(PORT, () => console.log(`[speech] listening on port ${PORT}`));
