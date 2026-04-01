'use strict';
const axios = require('axios');
var crypto = require('crypto'),
    algorithm = 'AES-128-ECB',
    password = '!z%C*F-JaNdRgUkX';

function encrypt(text){
  var cipher = crypto.createCipher(algorithm,password)
  var crypted = cipher.update(text,'utf8','hex')
  crypted += cipher.final('hex');
  return crypted;
}

function decrypt(text){
  var decipher = crypto.createDecipher(algorithm,password)
  var dec = decipher.update(text,'hex','utf8')
  dec += decipher.final('utf8');
  return dec;
}

module.exports.sendSMS = (number, text,) => {
  //SMPP_TELENOR_8038
  //SMPP_ZONG152
  //SMPP_MOBI8030
  const url = ``;
  console.log('sendSMS url: ',url);
  axios.get(url)
    .then(response => {
      console.log('sendSMS ',response.data);
    })
    .catch(error => {
      console.log(error);
    });
};

module.exports.sendTestSMS = (number, text,) => { 
  var enc="{'msisdn': '923315080443', 'message':'This is a test message', 'mask': '8068'}";
  enc=encrypt(enc);
  console.log('encryption is: ',enc);
  var dec=decrypt(enc);
  console.log('decryption is: ',dec);
}
