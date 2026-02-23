const express = require("express");
const serverless = require("serverless-http");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// API KEY dari ENV
const apiKeys = process.env.API_KEYS.split("83f1176cff36c635c61c581000e4be646eabadeafd4468e3c2f487dc4173351d");

const TARGET_URL =
  "https://foreign-marna-sithaunarathnapromax-9a005c2e.koyeb.app/api/channel/react-to-post";

app.post("/api/react", async (req, res) => {
  const { link, emoji } = req.body;

  if (!link || !emoji) {
    return res.status(400).json({ success: false });
  }

  let success = 0;
  let fail = 0;

  for (const apiKey of apiKeys) {
    try {
      await axios.post(
        TARGET_URL,
        { post_link: link, reacts: emoji },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
        }
      );
      success++;
    } catch {
      fail++;
    }
  }

  res.json({ success, fail });
});

// INI YANG PALING PENTING
module.exports.handler = serverless(app);
