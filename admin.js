// Vercel Serverless Function for Admin
const ADMIN_EMAIL = "alamgir151k@gmail.com";
const ADMIN_PASS = "000786";
const SECRET_TOKEN = "super-secret-admin-token-123";

// Note: Vercel functions are stateless. For persistent stats, 
// you should connect this to a database like MongoDB or KV.
let mockStats = {
    total: 1250,
    maint: false,
    auto: true
};

let mockLogs = [
    { time: Date.now(), method: 'phone', value: '923001234567', status: 'Success: 10' },
    { time: Date.now() - 100000, method: 'email', value: 'test@mail.com', status: 'Success: 5' }
];

module.exports = async (req, res) => {
    if (req.method === 'POST') {
        const { action, email, password, token, type } = req.body;

        if (action === 'login') {
            if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
                return res.status(200).json({ success: true, token: SECRET_TOKEN });
            }
            return res.status(401).json({ success: false, error: "Invalid credentials" });
        }

        if (token !== SECRET_TOKEN) return res.status(403).json({ error: "Unauthorized" });

        if (action === 'toggle') {
            if (type === 'maint') mockStats.maint = !mockStats.maint;
            if (type === 'auto') mockStats.auto = !mockStats.auto;
            return res.status(200).json({ success: true });
        }
    }

    if (req.method === 'GET') {
        const { token } = req.query;
        if (token !== SECRET_TOKEN) return res.status(403).json({ error: "Unauthorized" });

        return res.status(200).json({
            success: true,
            stats: mockStats,
            logs: mockLogs
        });
    }
};
