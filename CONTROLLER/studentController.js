const liststudent = require("../MODEL/studentModel");
// const lsitproduct = require("../MODEL/studentModel");

// 1. Create getAllStudent() -> Status 200 -> get success
const getAllStudent = (req, res) =>
    {
        return res.status(200).json
        ({
            status:200,
            message:"Productget sucessfully",
            data:liststudent
        });
    }
// 2. Create CreateStudent() -> Post (Status: 201) -> Created 
const createStudent = (req,res) =>
{
    const{studentname, gender, age, subject, payment} = req.body;
    const  newStudent = 
    {
        studentid: liststudent.length + 1,
        studentname: studentname.trim(),
        gender: gender, 
        age: age,
        subject: subject,
        payment: payment

    }
    liststudent.push(newStudent);
    return res.status(201).json
    ({
        status:201,message:"Student created successfully" , data: liststudent
    });
}

// 3. create getstudentbyId() -> (status : 400, 404, 200)
const getstudentByID = (req, res) => {
    const id =Number (req.params.id);

    // A. Set Status code: 400 => Bad Request
    if(!Number.isInteger(id) || id < 0){
        return res.status(400).json({
            status:400,
            message:" StudentID must is integer is not string "
        });
    }
    const findstudent = liststudent.find(
        s => s.studentid === id
    );

    // B. set status code: 404 => Not Found
    if(!findstudent){
        return res.status(404).json({
            status: 404, message:"Student Is not found, check again "
        });

    }

    // C.  set status code: 200 => Get ID Success
    return res.status(200).json({
        status:200,message:"Student get id successfully!", data: findstudent
    });

}



module.exports = {
    getAllStudent,
    createStudent,
    getstudentByID
}
    