const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// rota raiz (teste)
app.get('/', (req, res) => {
  res.send('API TTS rodando 🚀');
});

// 🔊 rota do TTS (ESSA É A IMPORTANTE)
app.post('/tts', (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Texto é obrigatório' });
  }

  // resposta simulada (áudio fake só pra funcionar)
  res.json({
    success: true,
    text: text,
    audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
