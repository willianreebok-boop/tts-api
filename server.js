const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("API TTS funcionando 🚀");
});

app.get("/tts", (req, res) => {
  const text = req.query.text || "Olá mundo";

  res.json({
    message: "TTS recebido",
    text: text
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
