const mineflayer = require("mineflayer");
const fs = require("fs");
const path = require("path");

// Create a cache directory for authentication
const cacheDir = path.join(__dirname, ".minecraft");
if (!fs.existsSync(cacheDir)) {
    fs.mkdirSync(cacheDir, { recursive: true });
}

var settings = {
    host: "Blaze_Test_Server.aternos.me",
    port: 13262,
    version: "1.21",
    auth: "microsoft",
    profilesFolder: cacheDir  // Save authentication cache locally
};

const bot = mineflayer.createBot(settings);

bot.on('spawn', () => {
    console.log("Bot spawned successfully!");
});

bot.on('error', err => console.log("Error:", err));
bot.on('kicked', reason => console.log('Kicked:', reason));
bot.on('end', reason => console.log('End:', reason));