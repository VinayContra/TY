const mongoose = require('mongoose');
const url = process.env.DB_URL;
function connectToDb() {
    mongoose.connect(url).then(() => {
        console.log("database is connect sucessfully")
    })
        .catch(error => {
            console.log(error);
        })
}
module.exports = connectToDb;
