const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const cors = require('cors');

mongoose.connect('mongodb://localhost:27017/portfolio').then(() => console.log('database connected'))

app.use(express.json());
app.use(cors({ origin: 'http://localhost:4200' }));

const skillsRoute = require('./skills');
app.use('/portfolio/api/skills', skillsRoute);

const toolsRoute = require('./tools');
app.use('/portfolio/api/tools', toolsRoute);

const projectRoute = require('./projects');
app.use('/portfolio/api/projects', projectRoute);

const expreinceRoute = require('./experince');
app.use('/portfolio/api/experince', expreinceRoute);

const contactRoute = require('./contact');
app.use('/portfolio/api/contact', contactRoute);

const aboutRoute = require('./about');
app.use('/portfolio/api/about', aboutRoute);

app.use((req,res)=>{
    res.status(404).json({error:'not found resource'})
})
app.listen(port,_=> console.log(`server started at port ${port}`))