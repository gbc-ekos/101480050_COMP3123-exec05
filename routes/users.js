const {Router} = require("express/lib/express");
const data = require("../user.json");
const routerUser = Router();

/*
- Return all details from user.json file to client as JSON format
*/
routerUser.get('/profile', (req, res) => {
    const data = require('../user.json');
    res.send(data);
});


/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and  passsword is valid then send resonse as below 
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below 
    {
        status: false,
        message: "User Name is invalid"
    }
- If passsword is invalid then send response as below 
    {
        status: false,
        message: "Password is invalid"
    }
*/
routerUser.post('/login', (req, res) => {
    const data = require('../user.json');
    const {username, password} = req.body;
    if (username !== data.username){
        res.send({
            status: false,
            message: "User Name is invalid"
        }, 401);
        return;
    }
    if (password !== data.password){
        res.send({
            status: false,
            message: "Password is invalid"
        }, 401);
        return;
    }
    res.send({
        status: true,
        message: "User Is valid"
    });
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
routerUser.get('/logout', (req, res) => {
    const {username} = req.query;
    if (!username){
        throw new Error('Username is required');
    }
    res.send(`<b>${username} successfully logout.<b>`);
});

module.exports = routerUser;