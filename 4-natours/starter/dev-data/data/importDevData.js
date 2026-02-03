const dotenv = require('dotenv');
const mongoose = require('mongoose');
const fs = require('fs');
const Tour = require('../../models/tourModel');
const User = require('../../models/userModel');
const Review = require('../../models/reviewModel');

dotenv.config({ path: `${__dirname}/../../config.env` });

const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD,
);
//read json files
const tours = JSON.parse(fs.readFileSync(`${__dirname}/tours.json`, 'utf-8'));
const users = JSON.parse(fs.readFileSync(`${__dirname}/users.json`, 'utf-8'));
const reviews = JSON.parse(
  fs.readFileSync(`${__dirname}/reviews.json`, 'utf-8'),
);

const importData = async () => {
  try {
    await Tour.create(tours);
    await User.create(users, { validateBeforeSave: false });
    await Review.create(reviews);
    console.log('data successfully loaded');
  } catch (err) {
    console.log(err);
  }
};

const deleteData = async () => {
  try {
    await Tour.deleteMany();
    await User.deleteMany();
    await Review.deleteMany();
    console.log('data deleted sucessfully');
  } catch (err) {
    console.log(err);
  }
};
mongoose
  .connect(DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log('DB connection successful');

    const closeConnection = async () => {
      await mongoose.connection.close();
      process.exit();
    };

    if (process.argv[2] === '--import') {
      await importData();
      await closeConnection();
    } else if (process.argv[2] === '--delete') {
      console.log('delete data is called');
      await deleteData();
      await closeConnection();
    } else {
      console.log(process.argv);
      await closeConnection();
    }
  })
  .catch((err) => {
    console.error('DB connection error:', err);
    process.exit(1);
  });

// if (process.argv[2] === '--import') {
//   importData();
// }

// if (process.argv[2] === '--delete') {
//   console.log('delete data is called');
//   deleteData();
// }

console.log(process.argv);
