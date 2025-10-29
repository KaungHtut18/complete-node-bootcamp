const express = require('express');

const tourControllers = require(`${__dirname}/../controllers/tourController`);

const router = express.Router();

// router.param('id', tourControllers.checkId);

router
  .route('/')
  .get(tourControllers.getAllTours)
  .post(tourControllers.createTour)
  .patch();

router
  .route('/:id')
  .get(tourControllers.getTour)
  .patch(tourControllers.updateTour)
  .delete(tourControllers.deleteTour);

module.exports = router;
