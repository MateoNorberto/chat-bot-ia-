import express from "express";
import cors from "cors";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // coincide exactamente con el nombre en .env
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  try {
    const response = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }],
    });
    res.json({ reply: response.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Error al procesar tu mensaje" });
  }
});

app.listen(5000, () => console.log("Backend corriendo en puerto 5000"));
