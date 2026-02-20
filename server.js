import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// API key will be stored safely in hosting settings
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Chat endpoint
app.post("/chat", async (req, res) => {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are FaceNova AI, expert in face shape, grooming, beauty, hairstyle and fashion advice. Give simple helpful answers."
          },
          {
            role: "user",
            content: req.body.message
          }
        ]
      })
    });

    const data = await response.json();
    res.json({ reply: data.choices[0].message.content });

  } catch (error) {
    res.json({ reply: "Error connecting FaceNova AI." });
  }
});

// Test route
app.get("/", (req,res)=>{
  res.send("FaceNova AI Server Running ✅");
});

// Server port
app.listen(10000, () => console.log("Server running"));
