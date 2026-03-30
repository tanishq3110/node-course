const express = require('express');
const userRouter = express.Router();

const { gethome } = require('../controller/homes');

userRouter.get("/", gethome);

module.exports = userRouter;
