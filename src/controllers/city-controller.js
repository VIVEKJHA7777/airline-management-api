const { CityService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { SuccessResponse,ErrorResponse } = require('../utils/common');

/** 
 *POST: /cities
 *req-body {name: 'London'}
*/

async function createCity(req,res){
  try{
    const city = await CityService.createCity({
      name: req.body.name,
    });
    console.log('after city service calad in controller')
    SuccessResponse.data = city;
    return res
            .status(StatusCodes.CREATED)
            .json(SuccessResponse);
  }
  catch(error){
    ErrorResponse.error = error;
    return res
            .status(error.statusCode)
            .json(ErrorResponse)
  }
}

/** 
 *DELETE: /cities
 *req-body {name: 'London'}
*/

async function destroyCity(req,res){
  try{
    const city = await CityService.destroyCity(req.params.id);
    SuccessResponse.data = city;
    return res
            .status(StatusCodes.CREATED)
            .json(SuccessResponse);
  }
  catch(error){
    ErrorResponse.error = error;
    return res
            .status(error.statusCode)
            .json(ErrorResponse)
  }
}

/** 
 *PATCH: /cities/:id
 *req-body {name: 'London'}
*/

async function updateCity(req,res){
  try{
    const { name } = req.body;
    console.log(name)
    const response = await CityService.updateCity(req.params.id,name);
    SuccessResponse.data= response;
    return res.status(StatusCodes.OK).json(SuccessResponse);
  }
  catch(error){
    ErrorResponse.error=error;
    console.log('.....');
    console.log(error.statusCode);
    return res.status(error.statusCode).json(ErrorResponse);
  }
}


module.exports = {
  createCity,
  destroyCity,
  updateCity
}