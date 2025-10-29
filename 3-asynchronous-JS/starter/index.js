const fs = require('fs');
const superagent = require('superagent');

const readFilePro = (file) => {
  return new Promise((resolve, reject) => {
    fs.readFile(file, (err, data) => {
      if (err) reject('File not found');
      resolve(data);
    });
  });
};

const writeFilePro = (file, data) => {
  return new Promise((resolve, reject) => {
    fs.writeFile(file, data, (err) => {
      if (err) reject(console.log('cannot write to file'));
      resolve('success');
    });
  });
};

const getDogPic = async () => {
  try {
    data = await readFilePro(`${__dirname}/dog.txt`);
    console.log(`Breed: ${data}`);

    const res1Pro = superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`
    );
    const res2Pro = superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`
    );
    const res3Pro = superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`
    );
    const all = Promise.all([res1Pro, res2Pro, res3Pro]);
    console.log(all);
    console.log(res.body.message);

    await writeFilePro('dog-img.txt', res.body.message);
    console.log('random dog image saved to file');
    return '2: Ready';
  } catch (err) {
    console.log(err);
    throw err;
  }
};
(async () => {
  try {
    console.log('1:willl get dog pic');
    const x = await getDogPic();
    console.log(x);
    console.log('3:done getting dog pic');
  } catch (err) {
    console.log('ERROR');
  }
})();

/*
console.log('1:willl get dog pic');
const x = getDogPic()
  .then((x) => {
    console.log(x);
    console.log('3:done getting dog pic');
  })
  .catch((err) => console.log('ERROR'));
*/
/*
readFilePro(`${__dirname}/dog.txt`)
  .then((data) => {
    console.log(`Breed: ${data}`);
    return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
  })
  .then((res) => {
    console.log(res.body.message);

    return writeFilePro('dog-img.txt', res.body.message);
    // fs.writeFile('dog-img.txt', res.body.message, (err) => {
    //   if (err) {
    //     return console.log('err.message');
    //   }
    //   console.log('random dog image saved to file');
    // });
  })
  .then(console.log('random dog image saved to file'))
  .catch((err) => console.log(err.message));
*/
