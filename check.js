require("dotenv").config();
const axios = require("axios");
const { text } = require("express");

// Check on file .env correct
if (process.env.CHAR_ID || process.env.BOT_TOKEN) {
    console.log("File env loaded chatid & bottoken successfull");
    console.log("1. CHAT_ID : ", process.env.CHAT_ID);
    console.log("2. BOT_TOKEN : ", process.env.BOT_TOKEN);
} else {
    console.log("Error loaded env ,file, please check again");
}

// create functin getTelegramBot() -> access username bot
async function getTelegramBot() {
    try {
        const response = await axios.get(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`
        ); const productid = 1, productname = "Coca Cola", price = 2.47, quantity = 2300,
            descriprion = "Add Coca Cola", created = "05-12-2026";
        const amount = price * quantity;
        const formatid = productid.toString().padStart(3, 0);
        const USDollar = new Intl.NumberFormat("en-US", {
            style: "currency", currency: "USD"
        });
        const message = `
 <b>============== PRODUCT INFORMATION===================</b>
 1. PRODUCT ID   : ${formatid}
 2. PRODUCT NAME : <b>${productname}</b>
 3. PRICE        : <u>${USDollar.format(price)}</u>
 4. QUANTITY     : <s>${quantity} Units</s>
 5. AMOUNT       : <i>${USDollar.format(amount)}</i>
 6. DESCRIPTION  : <a href="https://www.coca-cola.com/"> ${descriprion}</a>
 7. CREATED      : <code> ${created}</code>
 <b><i>=========== END OF PRODUCT========================</i></b>
 `;
        await axios.post(`
     https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                chat_id: process.env.CHAT_ID,
                text: message,
                parse_mode: "HTML"
            },
        ); then(() => {
            console.log("Telegram bot send to Telegram bot successfully");

        });

        if (response.data.ok) {
            console.log("NodeJS connect to Telegram BOT successfully"); console.log("Username BOT:", response.data.result.username);
        }
    } catch (error) {
        console.error("Error connect to TelegramBOT", error);
    }
    console.error("Error connect to TelegramBOT", error);
}




// call function geetTelegramBot()

getTelegramBot();