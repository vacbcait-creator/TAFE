const {
  home,
  createBLog,
  renderCreateBlog,
  renderAllBlog,
} = require('../controller/blogController');

const router = require('express').Router();

router.route('/').get(home);
router.route('/createblog').get(renderCreateBlog).post(createBLog);
router.route('/allblog').get(renderAllBlog);

module.exports = router;
