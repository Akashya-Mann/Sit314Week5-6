//  Part A
// const mongoose = require('mongoose');

// const sensordata = {
//   id: 0,
//   name: "temperaturesensor",
//   address: "221 Burwood Hwy, Burwood VIC 3125",
//   time: Date.now(),
//   temperature: 20
// };

// // randomise BEFORE stringify
// const low = 10;
// const high = 40;
// const reading = Math.floor(Math.random() * (high - low) + low);
// sensordata.temperature = reading;


// mongoose.connect('mongodb+srv://akmca:Password9690@sit314.9ki93rk.mongodb.net/sit314?retryWrites=true&w=majority&appName=SIT314');



// const Sensor = require('./models/sensor');

// const jsonString = JSON.stringify(sensordata);
// console.log(jsonString);

// const newSensor = new Sensor({
//   id: sensordata.id,
//   name: sensordata.name,
//   address: sensordata.address,
//   time: sensordata.time,
//   temperature: sensordata.temperature
// });

// newSensor.save().then(doc => {
//   console.log(doc);
// }).then(() => {
//   mongoose.connection.close();
// });
//PART B

// const mongoose = require('mongoose');
// const Sensor = require('./models/sensor');

// for (i = 0; i < 10; i++) {
//   starttime = Date.now();

//   mongoose.connect('mongodb+srv://akmca:Password9690@sit314.9ki93rk.mongodb.net/sit314?retryWrites=true&w=majority&appName=SIT314');

//   const sensordata = {
//     id: i,
//     name: "temperaturesensor",
//     address: "221 Burwood Hwy, Burwood VIC 3125",
//     time: Date.now(),
//     temperature: Math.floor(Math.random() * (40 - 10) + 10)
//   };

//   const newSensor = new Sensor(sensordata);

//   newSensor.save().then(doc => {
//     endtime = Date.now();
//     console.log(endtime - starttime); // ms
//     console.log(doc._id.toString());
//   }).then(() => {
//     mongoose.connection.close();
//   });
// }

const mongoose = require('mongoose');
const Sensor = require('./models/sensor');

setInterval(sensortest, 1000);

function sensortest() {
  starttime = Date.now();

  mongoose.connect('mongodb+srv://akmca:Password9690@sit314.9ki93rk.mongodb.net/sit314?retryWrites=true&w=majority&appName=SIT314');

  const sensordata = {
    id: Math.floor(Math.random() * 1e6),
    name: "temperaturesensor",
    address: "221 Burwood Hwy, Burwood VIC 3125",
    time: Date.now(),
    temperature: Math.floor(Math.random() * (40 - 10) + 10)
  };

  const newSensor = new Sensor(sensordata);

  newSensor.save().then(doc => {
    endtime = Date.now();
    console.log(endtime - starttime); 
    console.log(doc._id.toString());
  }).then(() => {

  });
}
