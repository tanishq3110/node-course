const fs = require('fs');
const path = require('path');
const rootdir = require('../utils/pathutil');

const favDataPath = path.join(rootdir, 'data', 'favourites.json');

module.exports = class Favourite {
    static addFavourite(id, callback) {
        Favourite.getFavourites((favourites) => {
            if (!favourites.includes(id)) {
                favourites.push(id);
                fs.writeFile(favDataPath, JSON.stringify(favourites, null, 4), (err) => {
                    if (err) {
                        console.log(err);
                    }
                    if (callback) callback();
                });
            } else {
                if (callback) callback();
            }
        });
    }

    static getFavourites(callback) {
        fs.readFile(favDataPath, 'utf8', (err, data) => {
            if (!err) {
                try {
                    return callback(JSON.parse(data));
                } catch (e) {
                    return callback([]);
                }
            }
            callback([]);
        });
    }
    static removeFavourite(id, callback) {
        Favourite.getFavourites((favourites) => {
            const updatedFavourites = favourites.filter(favId => favId !== id);
            fs.writeFile(favDataPath, JSON.stringify(updatedFavourites, null, 4), (err) => {
                if (err) {
                    console.log(err);
                }
                if (callback) callback();
            });
        });
    }
}
