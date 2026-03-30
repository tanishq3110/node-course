const fs = require('fs');
const path = require('path');
const rootdir = require('../utils/pathutil');


module.exports = class Home {
    constructor(homename, price, location, photoUrl) {
        this.homename = homename;
        this.price = price;
        this.location = location;
        this.photoUrl = photoUrl;
    }

    save() {
        this.id = Math.random().toString();
        Home.fetchAll((registeredhomes) => {
            registeredhomes.push(this);
            const homedatapath = path.join(rootdir, 'data', 'homes.json');
            fs.writeFile(homedatapath, JSON.stringify(registeredhomes, null, 4), (err) => {
                if (err) {
                    console.log(err);
                }
            });
        });
    }

    static fetchAll(callback) {
        const homedatapath = path.join(rootdir, 'data', 'homes.json');
        fs.readFile(homedatapath, 'utf8', (err, data) => {
            if (!err) {
                return callback(JSON.parse(data));
            }
            callback([]);
        });
    }

    static findById(id, callback) {
        Home.fetchAll(homes => {
            const home = homes.find(h => h.id === id);
            callback(home);
        });
    }
}



