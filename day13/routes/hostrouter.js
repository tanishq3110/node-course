const express = require('express');
const hostRouter = express.Router();

const { getaddhome, postaddhome } = require('../controller/homes');

hostRouter.get("/add-home", getaddhome);

hostRouter.post("/add-home", postaddhome);

exports.hostRouter = hostRouter;

