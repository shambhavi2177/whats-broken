require('dotenv').config();

const express = require('express');
const methodOverride = require('method-override');
const connectDB= require('./db');
const issueRoutes= require('./routes/issueRoutes');

const app= express();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // form data
app.use(methodOverride('_method'));
app.use(express.static('src'))

connectDB();

PORT= process.env.PORT || 5000;

app.use('/issues',issueRoutes);

app.get('/', async (req, res) => {
    res.render('index'); // Later we pass DB data here
});

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})