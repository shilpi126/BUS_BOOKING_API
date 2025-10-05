const express = require("express");
const { addUser, getUsers } = require("../controllers/usersController");

const router = express.Router();

router.get("/",getUsers);
router.post("/add", addUser);




module.exports = router;