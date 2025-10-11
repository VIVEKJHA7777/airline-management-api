const dotenv = require('dotenv') // it reture and object

dotenv.config();

module.exports = {
  PORT: process.env.PORT
}