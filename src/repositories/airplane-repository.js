const CrudRepository = require('./crud-repository');
const { Airplane } = require('../models');
const { Model } = require('sequelize');

class AirplaneRepository extends CrudRepository {
  constructor(){
    super(Airplane);
  }

  //async somerawquery(){}
}

module.exports = AirplaneRepository;