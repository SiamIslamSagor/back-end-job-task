import express from "express";
import { elevenLabsConfig } from "../config/index.js";
import prisma from "../config/db.js";

const router = express.Router();

const elevenLabsApiKey = elevenLabsConfig.apiKey;

// POST /api/elevenlabs/text-to-speech
router.post("/text-to-speech", async (req, res) => {
  const { text } = req.body;
  console.log("Text:", text);

  if (!text?.trim()) return res.status(400).json({ error: "Word is required" });

  try {
    console.log("hittext to speech route");
    if (!elevenLabsApiKey) {
      return res.status(500).json({
        error: "ElevenLabs API key is not set",
        message: "Please set the ELEVENLABS_API_KEY environment variable",
      });
    } 

    const existingVoice = await prisma.voice.findUnique({
      where: {
        word: text.toLowerCase(),
      },
    });

    if (existingVoice) {
      console.log("Voice found in database", existingVoice.word);
      return res.status(200).json({
        success: true,
        data: existingVoice.audio,
      });
    }

    console.log("Voice not found in database, fetching from ElevenLabs");

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${elevenLabsConfig.voiceId}`,
      {
        method: "POST",
        body: JSON.stringify({
          text: text,
          model_id: elevenLabsConfig.model,
          voice_settings: {
            stability: elevenLabsConfig.stability,
            similarity_boost: elevenLabsConfig.similarityBoost,
          },
        }),
        headers: {
          Accept: "audio/mpeg",
          "Content-Type": "application/json",
          "xi-api-key": elevenLabsApiKey,
        },
      }
    );
   
    if (!response.ok) {
      const errorData = await response.json();
    
      const errorMessage = errorData.detail?.message || "Unknown error";
      return res.status(500).json({
        error: "Text-to-speech failed",
        message: errorMessage,
        status: response.status,
      });
    }
 
    const audioBuffer = await response.arrayBuffer();
    const audioBase64 = Buffer.from(audioBuffer).toString("base64");

    await prisma.voice.create({
      data: {
        word: text.toLowerCase(),
        audio: audioBase64,
      },
    });

    console.log("Voice saved to database", audioBase64);

    return res.status(200).json({
      success: true,
      data: audioBase64,
    });
  } catch (error) {
      
    const errorMessage =
      typeof error === "object" && error !== null
        ? JSON.stringify(error)
        : error.message || "FAILED TO CONVERT TEXT TO SPEECH";
    return res
      .status(500)
      .json({ error: "Text-to-speech failed", message: errorMessage });
  }
});


export default router;
