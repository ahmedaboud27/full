const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
/////////////////////////////


const user = require('./models/user');
app.use(express.json());

const product = require('./models/poduct');
app.use(express.json());

const comande = require('./models/comande');
app.use(express.json());

/////////////////////////////

require('dotenv').config();
const db_connect= require('./connect_db');
db_connect();

app.use('/user', require("./Routes/user"));
app.use('/product', require("./Routes/product"));
app.use('/comande', require("./Routes/comande"));


app.listen(process.env.PORT, (err)=>err ? console.log(err) : console.log(`Server is running `));
