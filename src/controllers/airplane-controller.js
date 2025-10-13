const { AirplaneService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { SuccessResponse,ErrorResponse } = require('../utils/common');

/** 
 *POST: /airplane
 *req-body {modelnumber: 'airbus320',capacity: 200}
*/

async function createAirplane(req,res){
  try{
    const airplane = await AirplaneService.createAirplane({
      modelNumber: req.body.modelNumber,
      capacity: req.body.capacity
    });
    SuccessResponse.data = airplane;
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

async function getAirplanes(req,res) {
  try{
    const airplanes = await AirplaneService.getAirplanes();
    SuccessResponse.data = airplanes;
    return res
            .status(StatusCodes.OK)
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
 *GET: /airplane/:id
 *req-body {modelnumber: 'airbus320',capacity: 200}
*/
async function getAirplane(req,res) {
  try{
    const airplanes = await AirplaneService.getAirplane(req.params.id);
    SuccessResponse.data = airplanes;
    return res
            .status(StatusCodes.OK)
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
 *DELETE: /airplane/:id
 *req-body {}
*/

async function destroyAirplane(req,res){
  try{
    const airplane = await AirplaneService.destroyAirplane(req.params.id);
    SuccessResponse.data = airplane;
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
 *PATCH: /airplane/:id
 *req-body { capacity:250}
*/

async function updateAirplane(req,res) {
  try{
    const { modelNumber,capacity } = req.body;
    console.log(capacity);
    const response = await AirplaneService.updateAirplane(req.params.id,modelNumber,capacity);
    SuccessResponse.data = response;
    return res
            .status(StatusCodes.OK)
            .json(SuccessResponse);
  }
  catch(error){
    ErrorResponse.error = error;
    return res
            .status(error.statusCode)
            .json(ErrorResponse)
  }
}

module.exports = {
  createAirplane,
  getAirplanes,
  getAirplane,
  destroyAirplane,
  updateAirplane
}