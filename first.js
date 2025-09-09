console.log('First Day of Node JS');

const fs = require('fs');
fs.writeFile('output.txt','Writing file',(err) => {
  if(err) console.log('Error occured');
  else console.log('File written successfully');
})