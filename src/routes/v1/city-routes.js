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

router.delete('/:id',
      CityController.destroyCity
    );

router.patch('/:id',
      CityMiddlewares.validateCreateRequest,
      CityController.updateCity
    );

module.exports = router;