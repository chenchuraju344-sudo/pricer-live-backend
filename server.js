const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.RAPIDAPI_KEY || 'b9368eaa78mshe41edf32aac7ccap116973jsne2837d63466d';
const API_HOST = 'real-time-product-search-data13.p.rapidapi.com';

// Helper function to extract product keywords from Short/Full URLs
function cleanQuery(input) {
    if (!input.startsWith('http')) return input;

    try {
        const urlObj = new URL(input);
        const pathSegments = urlObj.pathname.split('/').filter(Boolean);
        
        // Find segment containing product slug
        for (let seg of pathSegments) {
            if (seg.length > 5 && !seg.includes('.') && seg !== 'p' && seg !== 'dp') {
                return seg.replace(/-/g, ' ');
            }
        }
    } catch (e) {
        console.error("URL Parsing Error", e);
    }
    return input;
}

app.get('/api/search', async (req, res) => {
    try {
        const rawQuery = req.query.q;
        if (!rawQuery) {
            return res.status(400).json({ success: false, message: 'Query is required' });
        }

        // Auto-extract keywords even if short link is provided
        const searchQuery = cleanQuery(rawQuery);

        const response = await axios.get(`https://${API_HOST}/search.php`, {
            params: { q: searchQuery },
            headers: {
                'x-rapidapi-host': API_HOST,
                'x-rapidapi-key': API_KEY
            }
        });

        res.json({
            success: true,
            extractedQuery: searchQuery,
            data: response.data
        });
    } catch (error) {
        console.error("API Fetch Error:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
