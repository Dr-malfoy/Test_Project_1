const { error } = require('console');
const { UserSave } = require('./../models');
const path = require('path');

//index.html
exports.getindexpage = async (req, res) => {
  res.sendFile(path.join(__dirname, '../../Frontend/index.html'));
}
//Home Page
exports.gethomepage = async (req, res) => {
  res.sendFile(path.join(__dirname, '../../Frontend/HomePage.html'));
}
//Admin page
exports.getadminpage = async (req, res) => {
  res.sendFile(path.join(__dirname, '../../Frontend/Adimpage.html'));
}
//Login Page
exports.getloginpage = async (req, res) => {
  res.sendFile(path.join(__dirname, '../../Frontend/loginPage.html'));
}
//Login Data Read
exports.getlogindata = async (req, res) => {
  try {
    console.log("Login body:", req.body);

    const { email, password } = req.body;

    const user = await UserSave.findOne({ where: { email } });

    if (!user) {

      return res.send("User not found");
    }

    if (email === "admin@gmail.com" && password === "admin") {

      return res.redirect('/adminpanel');
    }

    if (user.password === password) {
      return res.redirect('/home');
    }

    res.send("Wrong password");

  } catch (err) {
    console.error(err);
    res.status(500).send("Login error");
  }
};

//profile page

exports.getprofilepage = async (req, res) => {
  res.sendFile(path.join(__dirname, '../../Frontend/ProfilePage.html'));
}

// Signup page
exports.getsignuppage = async (req, res) => {
  res.sendFile(path.join(__dirname, '../../Frontend/SignupPage.html'));
};
//Signup Data read
exports.getsignupdata = async (req, res) => {
  try {
    console.log("Signup body:", req.body);



    await UserSave.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      number: req.body.number
    });

    res.redirect('/profile');

  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).send("Signup failed");
  }
};

