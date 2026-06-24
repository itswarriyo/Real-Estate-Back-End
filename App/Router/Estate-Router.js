let express = require("express");
const { enqueryInsert } = require("../Controller/Estate-Controller");


let enqueryroute = express.Router();

enqueryroute.post("/insert", enqueryInsert );

module.exports = enqueryroute;





