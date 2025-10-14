const express = require('express');

const { CityController } = require('../../controllers');
const { AirplaneMiddlewares } = require('../../middlewares');
const router = express.Router();

// /api/v1/cities post
router.post('/',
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