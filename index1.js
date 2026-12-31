const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());


const StudentRoute = require("./ROUTES/studentRoute");
const liststudent = require('./MODEL/studentModel');
app.use("/student", StudentRoute);



// 1. using status 200 -> get student success
app.get("/student", (req, res) =>{
    res.status(200).json({
        status:200,message:"Student get successfully!", data:liststudent
    });
});


//Access ROOT PROJECT 
app.get("/",(req,res)=>{
    res.send("NodeJS is starting........")
})
// Startup Server nodeJS 
app.listen(PORT,()=>{
    console.log(`Server is running on port:http://localhost:${PORT}`);
})