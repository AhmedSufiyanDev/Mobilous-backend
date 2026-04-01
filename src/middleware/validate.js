'use strict';

const {APIError} = require('../api-error');
const utils = require('../utils');

module.exports = (validator) => {
  return (req, res, next) => {
    const {error} = validator(req);
    if (error) throw new APIError(error.details[0].message.replace(/"/g, ''), utils.Status.BAD_REQUEST);
    next();
  }
};
