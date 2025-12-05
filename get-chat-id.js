// Chat ID ni olish uchun yordamchi script
// Bu faylni ishga tushiring: node get-chat-id.js

const axios = require('axios');

const TELEGRAM_BOT_TOKEN = '7708273869:AAEni5d6LU4m1pWQQPp7VtXDEG7Vs2caq1g';

async function getChatId() {
    try {
        // Botning oxirgi xabarlarini olish
        const response = await axios.get(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`);
        
        if (response.data.ok && response.data.result.length > 0) {
            // Oxirgi xabar yuboruvchining Chat ID sini olish
            const lastUpdate = response.data.result[response.data.result.length - 1];
            const chatId = lastUpdate.message?.chat?.id || lastUpdate.message?.from?.id;
            
            if (chatId) {
                console.log('\n✅ Chat ID topildi:');
                console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
                console.log(`Chat ID: ${chatId}`);
                console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
                console.log('Bu Chat ID ni quyidagi fayllarga qo\'ying:');
                console.log('1. script.js faylida (144-qator)');
                console.log('2. server.js faylida (17-qator)\n');
                
                return chatId;
            } else {
                console.log('❌ Chat ID topilmadi. Botga xabar yuborib ko\'ring.');
            }
        } else {
            console.log('❌ Botga hali hech kim xabar yubormagan.');
            console.log('Botga start bering yoki biror xabar yuboring, keyin qayta urinib ko\'ring.\n');
        }
    } catch (error) {
        console.error('❌ Xatolik:', error.response?.data || error.message);
        
        if (error.response?.data?.error_code === 401) {
            console.log('\n⚠️  Bot Token noto\'g\'ri. BotFather dan yangi token oling.\n');
        }
    }
}

getChatId();

