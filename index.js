const express = require('express');
const app = express();
const userRouter = require('./routes/users');
const path = require("node:path");

const router = express.Router();
/*
- Create new html file name home.html
- add <h1> tag with message "Welcome to ExpressJs Tutorial"
- Return home.html page to client
*/
router.get('/home', (req,res) => {
  res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use('/', router);
app.use('/api/v1/user', userRouter);

/*
Add error handling middleware to handle below error
- Return 500 page with message "Server Error"
*/
app.use((err,req,res,next) => {
  res.send('This is error router', 500);
});

app.listen(process.env.port || 8081);

console.log('Web Server is listening at port '+ (process.env.port || 8081));