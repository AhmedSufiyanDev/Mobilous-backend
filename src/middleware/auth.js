'use strict';

const {User} = require('../apps/user/model');
const utils = require('../utils');
const {APIError} = require('../api-error');

module.exports = function (req, res, next) {
  const token = req.header('Authorization');
  if (!token) throw new APIError('Access denied. No token provided.', utils.Status.UNAUTHORIZED);

  try {
    const bearer = 'Bearer ';
    if (!token.startsWith(bearer)) throw new Error();
    req.user = User.verifyAuthToken(token.replace(bearer, ''));
    next();
  }
  catch (ex) {
    throw new APIError('Invalid token.', utils.Status.BAD_REQUEST);
  }
};
