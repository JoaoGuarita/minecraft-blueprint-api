import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Inicializar a OpenAI com a tua chave
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Endpoint que recebe os dados do formulário e gera blueprints
app.post("/gerar-blueprint", async (req, res) => {
  const { tipoConstrucao, estilo, tamanho, materiais } = req.body;

  try {
    const prompt = `
Cria 3 blueprints realistas para Minecraft.
Tipo de construção: ${tipoConstrucao}
Estilo: ${estilo}
Tamanho: ${tamanho}
Materiais: ${materiais}
Cada blueprint deve ter passo-a-passo detalhado e lista de materiais.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 2000,
    });

    res.json({
      blueprints: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao gerar blueprints" });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor a correr na porta ${PORT}`);
});