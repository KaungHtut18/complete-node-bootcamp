const fs = require('fs');
const http = require('http');
const url = require('url');
const replaceTemplate = require('./module/replaceTemplate');
const slugify = require('slugify');
///////////////////////////
//blocking code
// const textIn = fs.readFileSync('./txt/input.txt', 'utf-8');
// console.log(textIn);

// const textOut = `This is what we know about avocado: ${textIn}.\nCreated on ${Date.now()}`;
// fs.writeFileSync('./txt/output.txt', textOut);
// console.log('File has been written')

//non-blocking code
// const txtInAsync = fs.readFile('./txt/start.txt','utf-8', (err,data1)=>{
//     fs.readFile(`./txt/${data1}.txt`, 'utf-8', (err,data2)=>{
//         console.log(data2);
//         fs.readFile(`./txt/append.txt`, 'utf-8', (err,data3)=>{
//         console.log(data3);
//         fs.writeFile('./txt/final.txt',`${data2}\n${data3}`,'utf-8',err =>{
//             console.log('Your file has been written');
//         })
//     })
//     })
// })
// console.log('Will read this');
//////////////////////////////

//SERRVER

const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, 'utf-8');
const dataObj = JSON.parse(data);
const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  'utf-8'
);
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  'utf-8'
);
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  'utf-8'
);

const slugs = dataObj.map((ele) => {
  return slugify(ele.productName, { lower: true });
});
console.log(slugs);
console.log(slugify('Fresh avocados', { lower: true }));

const server = http.createServer((req, resp) => {
  const { query, pathname } = url.parse(req.url, true);

  // Overview Page
  if (pathname === '/overview' || pathname === '/') {
    resp.writeHead(200, { 'Content-type': 'text/html' });

    const cardHtml = dataObj.map((el) => replaceTemplate(tempCard, el));
    const output = tempOverview.replace('{%PRODUCT_CARDS%}', cardHtml);

    resp.end(output);
  }

  //Product Page
  else if (pathname === '/product') {
    console.log(query);
    const product = dataObj[query.id];
    const output = replaceTemplate(tempProduct, product);
    resp.writeHead(200, {
      'Content-type': 'text/html',
    });
    resp.end(output);
  }

  //API
  else if (pathname === '/api') {
    const jsonData = JSON.parse(data);
    console.log(data);
    resp.writeHead(200, {
      'content-type': 'application/json',
    });
    resp.end(data);
  }

  //NOT FOUND
  else {
    resp.writeHead(404, {
      'Content-type': 'text/html',
      'my-own-header': 'Hello world',
    });
    resp.end('<h1>Page not found<h1>');
  }
});

server.listen(8000, '127.0.0.1', () => {
  console.log('Listening to requests on port 8000');
});
