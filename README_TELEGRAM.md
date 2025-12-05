# Telegram Bot Sozlash Ko'rsatmasi

## Muammo hal qilish

Agar xabar yuborishda xatolik yuz bersa, quyidagi qadamlarni bajaring:

### 1. Chat ID ni olish

1. Telegramda `@userinfobot` ni qidiring
2. Start tugmasini bosing
3. Bot sizga Chat ID ni yuboradi (masalan: `123456789`)
4. Bu raqamni `script.js` va `server.js` fayllarida `YOUR_CHAT_ID` o'rniga qo'ying

### 2. Backend Server ishga tushirish (Tavsiya etiladi)

CORS muammosini hal qilish uchun backend server ishlatish kerak:

```bash
# 1. Paketlarni o'rnatish
npm install

# 2. server.js faylida Chat ID ni sozlash
# TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID' o'rniga o'z Chat ID ni kiriting

# 3. Serverni ishga tushirish
npm start
```

Server `http://localhost:3000` da ishlaydi.

### 3. To'g'ridan-to'g'ri Telegram API (Alternativ)

Agar backend server ishlamasa, kod avtomatik ravishda to'g'ridan-to'g'ri Telegram API ga murojaat qiladi. Lekin CORS muammosi bo'lishi mumkin.

## Xatoliklar

### "Chat ID noto'g'ri"
- `@userinfobot` dan Chat ID ni oling
- `script.js` faylida `TELEGRAM_CHAT_ID` ni yangilang

### "Bot Token noto'g'ri"
- BotFather dan yangi token oling
- `script.js` va `server.js` fayllarida token ni yangilang

### "CORS xatolik"
- Backend serverni ishga tushiring (`npm start`)
- Yoki CORS proxy ishlatishingiz kerak

## Test qilish

1. Backend serverni ishga tushiring: `npm start`
2. `index.html` ni brauzerda oching
3. Kontakt formasini to'ldiring
4. "Xabar yuborish" tugmasini bosing
5. Telegramda xabarni tekshiring



