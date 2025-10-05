const express = require("express");
const { getBusesData, addBusesData } = require("../controllers/busesController");

const router = express.Router();

router.get("/available/:seats",getBusesData);
router.post("/add", addBusesData);




module.exports = router;