const { StatusCodes } = require('http-status-codes')
const { AirplaneRepository } = require('../repositories');
const { Logger } = require('../config');
const AppError = require('../utils/errors/app-error');

const airplaneRepository = new AirplaneRepository();

async function createAirplane(data){
    try{
      const airplane = await airplaneRepository.create(data);
      return airplane;
    }
    catch(error){
      if(error.name === 'SequelizeValidationError'){
        let explanation = [];
        error.errors.forEach((err)=>{
          explanation.push(err.message);
        })
        throw new AppError(explanation,StatusCodes.BAD_REQUEST);
      }
      Logger.error(error);
      throw new AppError('Cannot create a new Airplane Object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getAirplanes(){
  try{
    const airplanes = await airplaneRepository.getAll();
    return airplanes;
  }
  catch(error){
    Logger.error(error);
    throw new AppError('Cannot fetch data of all the airplanes',StatusCodes.INTERNAL_SERVER_ERROR);
  }
}

module.exports = {
  createAirplane,
  getAirplanes
}