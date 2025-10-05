
const db = require("../utils/db.connection");

const addBusesData = (req,res) =>{
const {busNumber, totalSeats, availableSeats} = req.body;

const insertQuery = 'INSERT INTO buses (busNumber, totalSeats, availableSeats) VALUES(?, ?, ?)';

db.execute(insertQuery, [busNumber, totalSeats, availableSeats], (err)=>{
    if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        return;
    }

    console.log("Value has been inserted");

    res.status(200).send(`Buses data with bus number ${busNumber} successfully added`);
})




}


const getBusesData = (req,res) =>{
    const {seats} = req.params;
    const selectQuery = "select * from Buses WHERE availableSeats > ?";

    db.execute(selectQuery, [seats], (err, results)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }
        res.status(200).send(results);
        console.log("Retrieve all buses with more than the specified number of available seats")
    })

}





module.exports = {
    addBusesData,
    getBusesData,
}


