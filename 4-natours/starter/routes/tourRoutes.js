const authController = require('../controllers/authController');
const reviewRouter = require('./reviewRoutes');

const express = require('express');
const {
  getTourStats,
  getMonthlyPlan,
} = require('../controllers/tourController');

const tourControllers = require(`../controllers/tourController`);

const router = express.Router();

// router.param('id', tourControllers.checkId);

router.route('/tour-stats').get(getTourStats);

router.use('/:tourId/reviews', reviewRouter);

router
  .route('/top-5-cheap')
  .get(tourControllers.aliasTopTour, tourControllers.getAllTours);

router
  .route('/')
  .get(tourControllers.getAllTours)
  .post(
    authController.protect,
    authController.restrictTo('admin', 'lead-guide'),
    tourControllers.createTour,
  )
  .patch();

router
  .route('/:id')
  .get(tourControllers.getTour)
  .patch(tourControllers.updateTour)
  .delete(
    authController.protect,
    authController.restrictTo('admin', 'lead-guide'),
    tourControllers.deleteTour,
  );

router
  .route('/monthly-plan/:year')
  .get(
    authController.protect,
    authController.restrictTo('admin', 'lead-guide', 'guide'),
    getMonthlyPlan,
  );

router
  .route('/tours-within/:distance/center/:latlng/unit/:unit')
  .get(tourControllers.getToursWithin);
module.exports = router;

router.route('/distances/:latlng/unit/:unit').get(tourControllers.getDistances);
