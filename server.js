const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.RAPIDAPI_KEY || 'b9368eaa78mshe41edf32aac7ccap116973jsne2837d63466d';
const API_HOST = 'real-time-product-search-data13.p.rapidapi.com';

app.get('/api/search', async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) {
            return res.status(400).json({ success: false, message: 'Query parameter "q" is required' });
        }

        // RapidAPI Real-Time Live Call
        const response = await axios.get(`https://${API_HOST}/search.php`, {
            params: { q: query },
            headers: {
                'x-rapidapi-host': API_HOST,
                'x-rapidapi-key': API_KEY
            }
        });

        // Send REAL raw live data back to frontend
        res.json({
            success: true,
            data: response.data
        });
    } catch (error) {
        console.error("API Fetch Error:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
