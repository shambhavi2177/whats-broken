require('dotenv').config();

const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const connectDB= require('./db');

const app= express();

//middlewares
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // form data
app.use(methodOverride('_method'));
app.use(express.static('src'))

app.use(session({
  secret: process.env.SESSION_SECRET,  // from .env
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,         // mitigate XSS stealing cookies
    // secure: true,        // enable in production behind HTTPS
    // sameSite: 'lax',
  }
}));

connectDB();

PORT= process.env.PORT || 5000;

//Routes

const issueRoutes= require('./routes/issueRoutes');
const adminRoutes= require('./routes/adminRoutes');

app.use('/issues',issueRoutes);
app.use('/admin',adminRoutes);

const categories = ["Infrastructure & Maintenance", "Academic & Faculty", "Utilities(Electricity,Water,Internet)", "Canteen & Food Services", "Administrative & Others"];


app.get('/', async (req, res) => {
    res.render('index',{ categories }); // Later we pass DB data here
});

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})