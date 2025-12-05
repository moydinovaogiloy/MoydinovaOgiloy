// Telegram bot va Chat ID ni test qilish uchun script
// node test-telegram.js

const axios = require('axios');

const TELEGRAM_BOT_TOKEN = '7708273869:AAEni5d6LU4m1pWQQPp7VtXDEG7Vs2caq1g';
const TELEGRAM_CHAT_ID = 7885344082;

async function testTelegram() {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🧪 Telegram Bot Test');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    // 1. Bot ma'lumotlarini tekshirish
    console.log('1️⃣ Bot ma\'lumotlarini tekshirish...');
    try {
        const botInfo = await axios.get(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`);
        if (botInfo.data.ok) {
            console.log('✅ Bot topildi:');
            console.log(`   Bot Username: @${botInfo.data.result.username}`);
            console.log(`   Bot Name: ${botInfo.data.result.first_name}`);
        }
    } catch (error) {
        console.log('❌ Bot topilmadi:', error.response?.data?.description || error.message);
        return;
    }
    
    console.log('\n2️⃣ Chat ID ni tekshirish...');
    console.log(`   Chat ID: ${TELEGRAM_CHAT_ID}`);
    
    // 2. Test xabar yuborish
    console.log('\n3️⃣ Test xabar yuborish...');
    try {
        const response = await axios.post(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            chat_id: TELEGRAM_CHAT_ID,
            text: '🧪 Test xabari - Portfolio saytidan!'
        });
        
        if (response.data.ok) {
            console.log('✅ Test xabar muvaffaqiyatli yuborildi!');
            console.log(`   Message ID: ${response.data.result.message_id}`);
            console.log('\n✅ Barcha testlar muvaffaqiyatli! Bot ishlayapti.');
        }
    } catch (error) {
        const errorData = error.response?.data;
        console.log('❌ Xabar yuborishda xatolik:');
        
        if (errorData) {
            console.log(`   Error Code: ${errorData.error_code}`);
            console.log(`   Description: ${errorData.description}`);
            
            if (errorData.error_code === 400) {
                if (errorData.description.includes('chat not found')) {
                    console.log('\n⚠️  Chat ID noto\'g\'ri!');
                    console.log('   Qadamlarni bajaring:');
                    console.log('   1. Botga start bering');
                    console.log('   2. node get-chat-id.js ni ishga tushiring');
                    console.log('   3. Yoki @userinfobot dan Chat ID ni oling');
                }
            } else if (errorData.error_code === 403) {
                console.log('\n⚠️  Bot sizga xabar yubora olmaydi!');
                console.log('   Botga start bering yoki botni blokdan chiqaring.');
            }
        } else {
            console.log('   Xatolik:', error.message);
        }
    }
    
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

testTelegram();



