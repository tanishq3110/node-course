const path = require('path');

const express = require('express');

// local modules
const userRouter = require('./routes/userrouter');
const { hostRouter } = require('./routes/hostrouter');
const rootDir = require('./utils/pathutil');
const { pageNotFound } = require('./controller/error');

const app = express();

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(rootDir, 'views'));

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.urlencoded({ extended: false }));

app.use(userRouter);
app.use("/host", hostRouter);

app.use(express.static(path.join(rootDir, "public")));

app.use(pageNotFound);

const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});