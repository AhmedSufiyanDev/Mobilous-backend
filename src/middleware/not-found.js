'use strict';

const utils = require('../utils');
const {APIError} = require('../api-error');

module.exports = function (req, res, next) {
  throw new APIError('URL Not Found', utils.Status.NOT_FOUND);
};
