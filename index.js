
require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

const path = require('path');
app.use('/uploads' , express.static(path.join(__dirname, 'uploads')));

const courseRouter = require('./router/courses-routes');
const userRouter = require('./router/users-routes');

app.use('/api/courses' , courseRouter);
app.use('/api/users' , userRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT , () => console.log(`listening on port ${PORT}`));
