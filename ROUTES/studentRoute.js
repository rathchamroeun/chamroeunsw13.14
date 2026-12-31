const express = require("express");
const router = express.Router();

const{getAllStudent, createStudent, getstudentByID} = 
require("../CONTROLLER/studentController");

//Using Method GET = Status 200
router.get("/", getAllStudent);
//Using Mothod Post + Status 201
router.post("/", createStudent);
// Using Method GET => studentid
router.get("/:id", getstudentByID)

module.exports = router;
