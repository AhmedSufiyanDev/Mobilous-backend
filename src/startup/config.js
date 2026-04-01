'use strict';

const config = require("../../config/default.conf");

module.exports = function () {
  if (!config.jwtPrivateKey) {
    throw new Error('FATAL ERROR: jwtPrivateKey is not defined.');
  }
  if (!config.eMailer.email) {
      throw new Error('FATAL ERROR: eMailer.email is not defined.');
  }
  if (!config.eMailer.password) {
      throw new Error('FATAL ERROR: eMailer.password is not defined.');
  }
};
