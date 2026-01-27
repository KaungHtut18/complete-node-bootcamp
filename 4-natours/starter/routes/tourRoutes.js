const authController = require('../controllers/authController');

const express = require('express');
const {
  getTourStats,
  getMonthlyPlan,
} = require('../controllers/tourController');

const tourControllers = require(`../controllers/tourController`);

const router = express.Router();

// router.param('id', tourControllers.checkId);

router.route('/tour-stats').get(getTourStats);

router
  .route('/top-5-cheap')
  .get(tourControllers.aliasTopTour, tourControllers.getAllTours);

router
  .route('/')
  .get(authController.protect, tourControllers.getAllTours)
  .post(tourControllers.createTour)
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

router.route('/monthly-plan/:year').get(getMonthlyPlan);

module.exports = router;
