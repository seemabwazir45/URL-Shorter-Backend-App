const express = require("express");
const router = express.Router();

const { handlegenrateurlshort } = require("../controller/url");

router.post("/", handlegenrateurlshort);

module.exports = router;