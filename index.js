const express = require('express');
const app = express();
const port = 4000;
const UserRouter = require('./Route/UserRoute');
const db = require('./models');
const path = require('path');

//Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//app.use(express.static(path.join(__dirname, 'Frontend')));

app.use('/', UserRouter);

//DataBase Sync
db.sequelize.sync()
  .then(() => console.log("Database Connected!"))
  .catch(err => console.error(err));

  //Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
