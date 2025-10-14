const { StatusCodes } = require('http-status-codes')
const { CityRepository } = require('../repositories');
const { Logger } = require('../config');
const AppError = require('../utils/errors/app-error');
const { Model } = require('sequelize');


const cityRepository = new CityRepository();

async function createCity(data){
  try{
    console.log('city service run');
      const city = await cityRepository.create(data);
      return city;
    }
    catch(error){
      console.log(error)
      if(error.name == 'SequelizeValidationError'){

        console.log('this issue comes...');
        let explanation = [];
        error.errors.forEach((err)=>{
          explanation.push(err.message);
        })
        throw new AppError(explanation,StatusCodes.BAD_REQUEST);
      }
      Logger.error(error);
      console.log('this second issue comes...');
      throw new AppError('Cannot create a new City Object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function destroyCity(id){
try{
    const response = await cityRepository.destroy(id);
    return response;
  }
  catch(error){
    Logger.error(error);
    if(error.statusCode === StatusCodes.NOT_FOUND){
      throw new AppError('The City you requested to delete is not present',error.statusCode);
    }
    throw new AppError('Cannot fetch data of the City',StatusCodes.INTERNAL_SERVER_ERROR);
  }
}

async function updateCity(id,name){
  try{
    const updateData = {};
    if(name!=undefined) updateData.name = name;
    console.log(updateData)
    const response = await cityRepository.update(id,updateData);
    console.log(response);
    return response;
  }
  catch(error){
    Logger.error(error);
    if(error.statusCode === StatusCodes.NOT_FOUND){
      throw new AppError('The City you requested to update is not present',error.statusCode);
    }
    throw new AppError('Cannot update data of the City',StatusCodes.INTERNAL_SERVER_ERROR);
  }
}

module.exports = {
  createCity,
  destroyCity,
  updateCity
}
