'use strict';

const {UserRolesEnum} = require('../apps/enum');
const utils = require('../utils');
const {APIError} = require('../api-error');

module.exports = function (req, res, next) {
  // 401 Unauthorized
  // 403 Forbidden 
  if (!(req.user.type === UserRolesEnum.SITE_ADMIN || req.user.type === UserRolesEnum.SUPERVISOR)) 
  throw new APIError('Access denied.', utils.Status.FORBIDDEN);
  next();
};
