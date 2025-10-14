const { StatusCodes } = require('http-status-codes');

const { ErrorResponse } = require('../utils/common');
const AppError = require('../utils/errors/app-error');

function validateCreateRequest(req,res,next){
  if(req.body === undefined || !req.body.name){
    ErrorResponse.message = 'Something went wrong while Fetching Model Number from the request body';
    ErrorResponse.error = new AppError(['City Name not found in the incoming request'],StatusCodes.BAD_REQUEST);
     return res       
             .status(StatusCodes.BAD_REQUEST)
             .json(ErrorResponse);
  }
  next();
}

function validateUpdateRequest(req,res,next){
  if(req.body === undefined || req.body.name === ''){
    ErrorResponse.message = 'Something went wrong, No Data found to update'
    ErrorResponse.error = new AppError('Not any data found to update', StatusCodes.NOT_FOUND);
    return res
             .status(StatusCodes.NOT_FOUND)
             .json(ErrorResponse);
  }
  next();
}

module.exports = {
  validateCreateRequest,
  validateUpdateRequest
}