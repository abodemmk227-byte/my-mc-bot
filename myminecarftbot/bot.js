const mineflayer = require('mineflayer');
const http = require('http');

// نظام تشغيل وهمي لكي يقبله الموقع السحابي ولا يغلق البوت
http.createServer((req, res) => {
  res.write("Bot is alive!");
  res.end();
}).listen(process.env.PORT || 3000);

// === إعدادات السيرفر الخاص بك ===
const botOptions = {
    host: '1234-CADG.aternos.me:23024',   // <--- امسح هذا واكتب آيبي سيرفرك بين العلامتين ''
    port: 25565,                  // <--- غير البورت إذا كان سيرفرك يستعمل بورت مختلف
    username: 'Pro_Bot_24H',      // اسم البوت داخل اللعبة
    version: false                // يتعرف على إصدار السيرفر تلقائياً
};

let bot;

function createMyBot() {
    bot = mineflayer.createBot(botOptions);

    bot.on('spawn', () => {
        console.log(`[√] البوت ${bot.username} دخل السيرفر ويعمل الآن!`);
        bot.chat('أهلاً! أنا بوت السيرفر المطور، أعمل 24 ساعة بدون نوم.');
    });

    bot.on('chat', (username, message) => {
        if (username === bot.username) return;
        const msg = message.toLowerCase().trim();

        // نظام الردود التلقائية:
        if (msg === 'سلام' || msg === 'السلام عليكم') {
            bot.chat(`وعليكم السلام ورحمة الله وبركاته، نورت السيرفر يا ${username}!`);
        }
        else if (msg === 'كيفك' || msg === 'شلونك') {
            bot.chat(`الحمد لله بخير وأحرس السيرفر! أنت كيفك يا ${username}؟`);
        }
    });

    bot.on('end', (reason) => {
        console.log(`[!] انفصل البوت بسبب: ${reason}. إعادة اتصال تلقائي بعد 5 ثوانٍ...`);
        setTimeout(createMyBot, 5000);
    });

    bot.on('error', (err) => {
        console.log(`[X] حدث خطأ في الاتصال: ${err.message}`);
    });
}

createMyBot();