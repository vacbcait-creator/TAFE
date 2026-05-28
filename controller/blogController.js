exports.home = (req,res)=>{
  res.render("home");
}

exports.renderCreateBlog = (req, res) => {
  res.render('createblog');
};
exports.renderAllBlog = (req, res) => {
  res.render('allblog');
};
exports.createBLog = (req, res) => {
  try {
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: 'Server error',
    });
  }
};