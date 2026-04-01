'use strict';

const mongoose = require('mongoose');
const {APIError} = require('../api-error');
const utils = require('../utils');

module.exports = function (req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id))
    throw new APIError('Invalid ID.', utils.Status.NOT_FOUND);
  next();
};
