const express = require('express');
const { Router } = require('express');
const { isValidKey } = require("../../");

const {
    pagination,
    getById,
    createUser,
    deleteUser,
    updateUser,
} = require("./users.service");

const router = Router();

router.get("/", pagination);
router.get("/:id", getById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
