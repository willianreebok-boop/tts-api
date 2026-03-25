const express = require("express");
const gTTS = require("gtts");
const fs = require("fs");

const app = express();

app.get("/", (req, res) => {
  res.send("API TTS funcionando com voz 🔊");
});

app.get("/tts", (req, res) => {
  const text = req.query.text || "Olá mundo";

  const filePath = "audio.mp3";
  const gtts = new gTTS(text, "pt");

  gtts.save(filePath, function (err) {
    if (err) {
      return res.send("Erro ao gerar áudio");
    }

    res.download(filePath, "tts.mp3", () => {
      fs.unlinkSync(filePath);
    });
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});

---

🎯 RESULTADO

👉 Vai baixar um arquivo:

tts.mp3

👉 Quando abrir: 🔊 Vai ouvir a voz falando o texto


---

🚨 SE DER ERRO

Me manda print de:

Logs do Railway

Ou erro que apareceu



---

🔥 SE QUISER MELHORAR

Posso te ajudar a:

Voz mais natural (tipo IA humana)

Escolher idioma

Ajustar velocidade

Fazer streaming ao invés de download



---

👉 Me fala:

Funcionou o áudio?

Se sim, próximo nível é deixar voz estilo IA real tipo ElevenLabs 😈
