// Vercel Serverless Function for Registration
const axios = require('axios');

// Simple in-memory store for demo (Vercel functions are stateless, 
// for real persistence use a DB like MongoDB or Upstash Redis)
let stats = { total: 0, logs: [] }; 

module.exports = async (req, res) => {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const { method, value, count } = req.body;
    const url = "https://prod.fitflexapp.com/api/users/signupV1";
    
    let success = 0;
    let failed = 0;

    try {
        for (let i = 0; i < parseInt(count); i++) {
            const payload = {
                type: method === 'phone' ? 'msisdn' : 'email',
                user_platform: "Android",
                country_id: "162",
                msisdn: method === 'phone' ? value : "",
                email: method === 'email' ? value : ""
            };

            try {
                const response = await axios.post(url, payload, { timeout: 5000 });
                if (response.status === 200) success++;
                else failed++;
            } catch (e) {
                failed++;
            }
            // Small delay
            await new Promise(resolve => setTimeout(resolve, 50));
        }

        res.status(200).json({ 
            success: true, 
            results: { success, failed } 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
