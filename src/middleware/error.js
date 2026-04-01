'use strict';

const winston = require('winston');
const utils = require('../utils');

module.exports = function (err, req, res, next) {
  winston.error(err.message, err);
  let message = 'Something failed.';
  // error
  // warn
  // info
  // verbose
  // debug
  // silly

  module.exports.deleteUploadedFiles(req);

  if (err) {
    if (err.name === 'ValidationError') {
      return utils.sendJSONresponse(res, utils.Status.BAD_REQUEST, err.errors[Object.keys(err.errors)[0]].message, null);
    }
    if (err.name === 'APIError') {
      return utils.sendJSONresponse(res, err.status, err.message, null);
    }
  }

  utils.sendJSONresponse(res, utils.Status.INTERNAL_SERVER_ERROR, message, null);
};

module.exports.deleteUploadedFiles = (req) => {
  const unsafeMethods = ['POST', 'PUT', 'PATCH'];
  if (unsafeMethods.includes(req.method)) {
    utils.deleteFileFromRequest(req);
    utils.deleteFilesFromRequest(req);
  }
};
