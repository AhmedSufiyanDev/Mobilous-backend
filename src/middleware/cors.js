'use strict';

const cors = require('cors');

module.exports = function (app) {

  // const whitelist = ['http://195.201.61.53:8080',];
  // const corsOptions = {
  //   credentials: true, // This is important.
  //   origin: (origin, callback) => {
  //     if(whitelist.includes(origin))
  //       return callback(null, true) 
  //       callback(new Error('Not allowed by CORS'));
  //   }
  // }

  app.use(cors()); 
};
