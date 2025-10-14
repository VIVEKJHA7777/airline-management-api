const express = require('express');

const { CityController } = require('../../controllers');
const { CityMiddlewares } = require('../../middlewares');
const router = express.Router();

// /api/v1/cities post
router.post('/',
      CityMiddlewares.validateCreateRequest,
      CityController.createCity
    );

// router.get('/',
//       AirplaneController.getAirplanes
//     );

// router.get('/:id',
//       AirplaneController.getAirplane
//     );

// router.delete('/:id',
//       AirplaneController.destroyAirplane
//     );

// router.patch('/:id',
//       AirplaneMiddlewares.validateUpdateRequest,
//       AirplaneController.updateAirplane
//     );

module.exports = router;