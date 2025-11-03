const { Router } = require("express")
const isValidKey = require("../middleware/isValidKey.middleware")

const secretRouter = Router()


secretRouter.get("/",isValidKey,(req,res) => {
    res.json("secret info")
})



module.exports = secretRouter