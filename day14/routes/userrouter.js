const express = require('express');
const userRouter = express.Router();

const { gethome, gethomedetails, postFavourite, getFavourites, postRemoveFavourite } = require('../controller/homes');

userRouter.get("/", gethome);
userRouter.get("/favourites", getFavourites);
userRouter.post("/favourite", postFavourite);
userRouter.post("/favourite/remove", postRemoveFavourite);
userRouter.get("/homes/:id", gethomedetails);

module.exports = userRouter;
