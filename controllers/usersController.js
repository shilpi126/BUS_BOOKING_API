const db = require("../utils/db.connection");

const addUser = (req,res) =>{
const {name, email} = req.body;

const insertQuery = 'INSERT INTO users (name,email) VALUES(?, ?)';

db.execute(insertQuery, [name,email], (err)=>{
    if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        return;
    }

    console.log("Value has been inserted");

    res.status(200).send(`User with name ${name} successfully added`);
})




}


const getUsers = (req,res) =>{
 const selectQuery = "select * from Users";

    db.execute(selectQuery, (err, results)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        console.log("Retrieve all users from the database")
    })

}





module.exports = {
    addUser,
    getUsers,
}