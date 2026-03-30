exports.getaddhome = (req, res, next) => {
    res.render('add-home', {
        pageTitle: 'Add Home',
        currentPage: 'addHome',

    });
}

// exports.getaddhome = getaddhome;
const Home = require('../models/home');

exports.postaddhome = (req, res, next) => {
    const { homeName, price, location, photoUrl } = req.body;
    const home = new Home(homeName, price, location, photoUrl);
    home.save();
    console.log("home registration successful", req.body, homeName);
    res.render('homeadded', { homeName: homeName });
}



exports.gethome = (req, res, next) => {
    Home.fetchAll((registeredhomes) => {
        res.render('home', {
            homes: registeredhomes,
            pageTitle: 'airbnb Home',
            currentPage: 'home'
        });
    });
}
