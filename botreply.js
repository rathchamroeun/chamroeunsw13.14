
require("dotenv").config();
const axios = require("axios");

const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;

let offset = 0;

async function runbotreply() {
    try {
        const response = await axios.get(`${API}/getUpdates`, {
            params: {
                offset: offset,
                timeout: 30
            }
        });

        for (const u of response.data.result) {

            offset = u.update_id + 1;

            if (u.message?.text) {

                const chatId = u.message.chat.id;
                const text = u.message.text.toLowerCase().trim();

                let reply = "I don't understand your word!";

                if (text === "hi") {
                    reply = "Hello, Mr / Ms!";
                }
                else if (text === "how are you?") {
                    reply = "I'm fine, thanks!";
                }
                else if (text === "what is your name?") {
                    reply = "I'm BOT Telegram.";
                }
                else if (text === "where do you study?") {
                    reply = "I am studying at SETEC Institute.";
                }

                // Send message to Telegram
                await axios.post(`${API}/sendMessage`, {
                    chat_id: Number(chatId),
                    text: reply
                });
                                

                console.log("Message sent:", sendResponse.data.ok);
                console.log("Chat ID:", chatId);
                console.log("Reply:", reply);
            }
        }

    } catch (error) {
        console.log(
            "Error:",
            error.response?.data || error.message
        );
    }

    setTimeout(runbotreply, 1000);
}

if (!process.env.BOT_TOKEN) {
    console.log("Please configure BOT_TOKEN in your .env file");
} else {
    console.log("Telegram bot is running...");
    runbotreply();
}
