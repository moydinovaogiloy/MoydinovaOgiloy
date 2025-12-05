// Telegram Bot API orqali xabar yuborish uchun backend server
// Node.js va Express.js kerak

const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Telegram Bot ma'lumotlari
const TELEGRAM_BOT_TOKEN = '7708273869:AAEni5d6LU4m1pWQQPp7VtXDEG7Vs2caq1g';
// Chat ID ni olish uchun: node get-chat-id.js yoki @userinfobot dan oling
const TELEGRAM_CHAT_ID = 7885344082; // Chat ID (raqam bo'lishi kerak, string emas)

// Xabar yuborish endpoint
app.post('/send-message', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({ 
                success: false, 
                error: 'Barcha maydonlar to\'ldirilishi kerak' 
            });
        }
        
        // Format message for Telegram
        const telegramMessage = `
📧 *Yangi xabar portfolio saytidan*

👤 *Ism:* ${name}
📧 *Email:* ${email}

💬 *Xabar:*
${message}

---
⏰ *Vaqt:* ${new Date().toLocaleString('uz-UZ')}
        `;
        
        // Send to Telegram
        const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
        
        // Chat ID ni raqamga aylantirish (agar string bo'lsa)
        const chatId = typeof TELEGRAM_CHAT_ID === 'string' ? parseInt(TELEGRAM_CHAT_ID) : TELEGRAM_CHAT_ID;
        
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('📤 Xabar yuborilmoqda...');
        console.log('Chat ID:', chatId);
        console.log('Token uzunligi:', TELEGRAM_BOT_TOKEN.length);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        const response = await axios.post(telegramUrl, {
            chat_id: chatId,
            text: telegramMessage,
            parse_mode: 'Markdown'
        });
        
        if (response.data.ok) {
            console.log('✅ Xabar muvaffaqiyatli yuborildi!');
            console.log('Message ID:', response.data.result.message_id);
            res.json({ success: true, message: 'Xabar muvaffaqiyatli yuborildi' });
        } else {
            // Detailed error information
            const errorCode = response.data.error_code;
            const errorDescription = response.data.description;
            
            console.error('❌ Telegram API Xatolik:');
            console.error('Error Code:', errorCode);
            console.error('Description:', errorDescription);
            console.error('Full Response:', JSON.stringify(response.data, null, 2));
            
            let errorMessage = errorDescription || 'Xabar yuborishda xatolik';
            
            if (errorCode === 401) {
                errorMessage = 'Bot Token noto\'g\'ri. BotFather dan yangi token oling.';
            } else if (errorCode === 400) {
                if (errorDescription && errorDescription.includes('chat not found')) {
                    errorMessage = `Chat ID noto'g'ri (${chatId}). @userinfobot dan Chat ID ni oling yoki node get-chat-id.js ni ishga tushiring.`;
                } else if (errorDescription && errorDescription.includes('Bad Request')) {
                    errorMessage = `Noto'g'ri so'rov. Chat ID: ${chatId}. Tekshirib ko'ring.`;
                } else {
                    errorMessage = `Xatolik: ${errorDescription}`;
                }
            } else if (errorCode === 403) {
                errorMessage = 'Bot sizga xabar yubora olmaydi. Botga start bering yoki botni blokdan chiqaring.';
            }
            
            res.status(500).json({ 
                success: false, 
                error: errorMessage,
                error_code: errorCode,
                chat_id_used: chatId
            });
        }
    } catch (error) {
        console.error('❌ Server xatolik:', error.message);
        
        if (error.response) {
            console.error('Response Data:', error.response.data);
            console.error('Status:', error.response.status);
        }
        
        let errorMessage = 'Server xatoligi';
        if (error.response && error.response.data) {
            const errorData = error.response.data;
            errorMessage = errorData.description || error.message;
            
            if (errorData.error_code === 400) {
                errorMessage = `Chat ID noto'g'ri. Tekshirib ko'ring: ${TELEGRAM_CHAT_ID}`;
            }
        } else {
            errorMessage = error.message || 'Noma\'lum xatolik';
        }
        
        res.status(500).json({ 
            success: false, 
            error: errorMessage,
            details: error.response?.data || null
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server ishlamoqda' });
});

app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} da ishlamoqda`);
    console.log(`Chat ID ni sozlashni unutmang!`);
});

