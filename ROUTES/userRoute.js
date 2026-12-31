const express = require("express");
const router = express.Router();
const axios = require("axios");
const { parse } = require("dotenv");
const BOT_TOKEN = process.env.BOT_TOKEN || "9019483886:AAEMYshzhjw_HDo8F3hHCVNO_ofTlu5Oafo";
const CHAT_ID = process.env.CHAT_ID || "1323371300";

router.post("/sendMessage", async(req, res) => {
    try{
        const {fullname, email, position, description} = req.body;
        console.log("User recevice data....!");
        const message =`
        ========= USER INFORMATION FORM ===========
            1.Fullname    :<b><i>${fullname}</i></b>;
            2.Email       :<s>${email}</s>;
            3.Position    :<u>${position}</u>;
            4.Description :<code>${description}</code>;
            5.Open Link: <a href="https://pixabay.com/">Open</a>
        ========= END OF INFORMATION    ===========

        `;
        const response = await axios.post(
            `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
            {
                chat_id: CHAT_ID,  text:message,parse_mode:"HTML"
            }
        );
        console.log(response.data);
        console.log("User send to Telegram Successfully ")
        return res.status(200).json({ok: true});

    }catch(error){
        console.error("Ërror send Message", error.response?.data || error.message);
        return res.status(500).json({ok: false, error: "Failed To send Message "})
    }
});
module.exports = router;