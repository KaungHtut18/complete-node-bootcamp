const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Tour = require(`${__dirname}/models/tourModel.js`);

dotenv.config({ path: `${__dirname}/config.env` });

const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD,
);

mongoose
  .connect(DB, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false,
  })
  .then(() => {
    console.log('DB connection successful');
  });
const app = require(`${__dirname}/app`);
//console.log(process.env);

const testTour = new Tour({
  name: 'The forest hiker',
  rating: 4.7,
  price: 497,
});

testTour
  .save()
  .then((doc) => console.log(doc))
  .catch((error) => console.log('Error: ', error));

const port = process.env.PORT || 3000;
//4)START SERVER
app.listen(port, () => console.log(`App is listening on port ${port}`));
