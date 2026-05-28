const { home } = require("../controller/blogController");

const router = require("express").Router();

router.route("/",).get(home);


module.exports = router;