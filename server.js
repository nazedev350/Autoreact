const express = require('express');
const cors = require('cors');
const axios = require('axios');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// GANTI INI DENGAN API KEY KAMU (Array)
// Misal: const apiKeys = ['key1', 'key2', 'key3'];
const apiKeys = [
    '83f1176cff36c635c61c581000e4be646eabadeafd4468e3c2f487dc4173351d',
    '83f1176cff36c635c61c581000e4be646eabadeafd4468e3c2f487dc4173351d' 
]; 

const TARGET_URL = 'https://foreign-marna-sithaunarathnapromax-9a005c2e.koyeb.app/api/channel/react-to-post';

app.post('/api/react', async (req, res) => {
    const { link, emoji } = req.body;

    if (!link || !emoji) {
        return res.status(400).json({ success: false, message: 'Link dan Emoji wajib diisi!' });
    }

    let successCount = 0;
    let failCount = 0;

    // Loop melalui semua API Keys (mirip logic bot kamu)
    for (const apiKey of apiKeys) {
        try {
            const response = await axios.post(TARGET_URL, {
                post_link: link,
                reacts: emoji
            }, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                }
            });

            if (response.data) {
                successCount++;
                console.log(`Sukses dengan key: ${apiKey.substring(0, 5)}...`);
            }
        } catch (error) {
            failCount++;
            console.error(`Gagal dengan key: ${apiKey.substring(0, 5)}... - ${error.message}`);
        }
    }

    res.json({
        success: true,
        message: `Proses Selesai! Berhasil: ${successCount}, Gagal: ${failCount}`
    });
});

app.listen(PORT, () => {
    console.log(`Server React Auto running at http://localhost:${PORT}`);
});