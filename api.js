const { Router } = require("express");
const usersRouter = require("./api/users/users.route");

const apiRouter = Router();

apiRouter.use("/users", usersRouter);

apiRouter.get("/",(req,res) => {
    res.send("this is '/ api router'")
})

module.exports = apiRouter;


