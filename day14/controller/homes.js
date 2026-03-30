exports.getaddhome = (req, res, next) => {
    res.render('add-home', {
        pageTitle: 'Add Home',
        currentPage: 'addHome',

    });
}

// exports.getaddhome = getaddhome;
const Home = require('../models/home');
const Favourite = require('../models/favourite');

exports.postaddhome = (req, res, next) => {
    let { homeName, price, location, photoUrl } = req.body;
    
    // Auto-correct to valid Static Path if they just drop a raw filename
    if (photoUrl && !photoUrl.startsWith('/') && !photoUrl.startsWith('http')) {
        photoUrl = '/image/' + photoUrl;
    }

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

exports.gethomedetails = (req, res, next) => {
    const homeId = req.params.id;
    
    Home.findById(homeId, home => {
        if (!home) {
            console.log("Error: Home not found for ID:", homeId);
            return res.redirect('/');
        }
        
        console.log("Home Details Loaded:", home);
        res.render('home-details', {
            home: home,
            pageTitle: 'Home Details',
            currentPage: 'home'
        });
    });
}

exports.postFavourite = (req, res, next) => {
    const homeId = req.body.homeId;
    Favourite.addFavourite(homeId, () => {
        res.redirect('/favourites');
    });
};

exports.getFavourites = (req, res, next) => {
    Home.fetchAll(homes => {
        Favourite.getFavourites(favIds => {
            const favoriteHomes = homes.filter(home => favIds.includes(home.id));
            res.render('favourites', {
                homes: favoriteHomes,
                pageTitle: 'My Favourites',
                currentPage: 'favourites'
            });
        });
    });
};

exports.postRemoveFavourite = (req, res, next) => {
    const homeId = req.body.homeId;
    Favourite.removeFavourite(homeId, () => {
        res.redirect('/favourites');
    });
};
