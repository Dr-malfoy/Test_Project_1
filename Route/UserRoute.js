const express = require('express');
const router = express.Router();
const path = require('path');
const UserController = require('../Controller/UserController');

//Index.html
router.get('/', UserController.getindexpage);

// Login
router.get('/loginpage', UserController.getloginpage);
router.post('/loginpage', UserController.getlogindata);

// Signup
router.get('/signuppage', UserController.getsignuppage);
router.post('/signuppage', UserController.getsignupdata);

// Profile page
router.get('/profile', UserController.getprofilepage);

//Admine Panel
router.get('/adminpanel', UserController.getadminpage);

//Home PAge
router.get('/home', UserController.gethomepage);


module.exports = router;
