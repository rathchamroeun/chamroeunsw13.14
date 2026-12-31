require("dotenv").config();
const axios = require("axios");
const path = require("path");
const fs = require("fs"); // fs = filesystem
const FormData = require("form-data");
const API=`https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chatId = process.env.CHAT_ID;

async function sendMultipleImage(chatId,images) {
    try{
        const form = new FormData();
        form.append("chat_id", chatId);
        const media = [];
        images.forEach((img,index) =>{
            const fileName = `photo${index}`;
            media.push({
                type: "photo", media:`attach://${fileName}`
            });
            form.append(
                fileName, fs.createReadStream(img)
            );
        });
        form.append("media", JSON.stringify(media));
        const response = await  axios.post(
            `${API}/sendMediaGroup`, form, 
            {
                headers:form.getHeaders()
            }
        );
        console.log(response.data);
        console.log("Multiple Images Sent Successfully");

    }catch(error){
        console.log("Error Sent Multiple Image", error)
    }
}

const listimage = [
    path.join(__dirname, "PHOTO", "1.jpg"),
    path.join(__dirname, "PHOTO", "2.jpg"),
    path.join(__dirname, "PHOTO", "3.jpg")
];

sendMultipleImage(process.env.CHAT_ID,listimage);