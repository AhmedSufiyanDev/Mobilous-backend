'use strict';

let del = require('delete');
let _ = require('lodash');
const path = require('path');
const config = require("../config/default.conf");

module.exports.ContentLength = {
  REGISTER: 500,
  LOGIN: 10000
};

module.exports.Constants = {};

module.exports.DateFormate = {
  DATE_D_MMM_YYYY: 'D MMM YYYY',
};

module.exports.AppMessages = {
  INCORRECT_CREDENTIAL: 'Invalid email, mobile number or password.',
  INCORRECT_USERNAME: 'Incorrect username.',
  INCORRECT_EMAIL: 'Incorrect email.',
  INCORRECT_PASSWORD: 'Incorrect password.',
  ALREADY_EXISTS: "Already Exists.",
  DOES_NOT_EXISTS: "Does Not Exists.",
  OPERATION_UNSUCCESSFUL: "Operation Unsuccessful.",
  OPERATION_SUCCESSFUL: "Operation Successful.",
  PARAMS_MISSING: "Params are missing.",
  INCORRECT_NEW_PASSWORD: "You entered old password, Please enter new one.",
  INCORRECT_VERIFICATION_CODE: "You entered invalid verification code.",
  IS_REQUIRED: "is required",
  IS_NOT_VALID: "is not valid",
  IN_FUTURE: "should be in future",
  DEMO: "Login is required",
};

module.exports.Status = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  DEMO: 422,
};

module.exports.Regx = {
  isAlphaOrSpace: /^[a-zA-Z]+(\s[a-zA-Z]+){0,}$/,
  isAlphanumericOrDotOrSpace: /^[a-zA-Z]+(\s[a-zA-Z0-9.]+){0,}$/,
};

module.exports.sendJSONresponse = (res, status, message, content) => {
  res.status(status);
  if (status === module.exports.Status.OK || status === module.exports.Status.CREATED || status === module.exports.Status.NO_CONTENT)
    res.json({
      statusCode: status,
      message: message,
      data: content
    });
  else
    res.json({
      statusCode: status,
      message: message 
    });
};

module.exports.deleteFileFromRequest = (req) => {
  if (_.isEmpty(req.file)) {
    return;
  }
  del.sync([req.file['path']]);
};

module.exports.deleteFilesFromRequest = (req) => {
  if (_.isEmpty(req.files)) {
    return;
  }
  for (let i = 0; i < req.files.length; i++) {
    let path = req.files[i]['path'];
    del.sync([path]);
  }
};

module.exports.deleteFile = (path) => {
  if (path) {
    del.sync([path]);
  }
};
module.exports.deleteFiles = (paths) => {
  if (paths && paths.length > 0) {
    paths.forEach((path) => {
      del.sync([path]);
    });
  }
};

module.exports.getEmailAttachments = (paths) => {
  if (_.isEmpty(paths)) return;
  let attachments = paths.map((item) => {
    let parse = path.parse(item);
    console.log(parse);
    const baseUrl = config.baseUrl;
    return {
      filename: parse.base,
      path: baseUrl + '/' + parse.dir,
      cid: item //same cid value as in the html img src
    }
  });
  console.log(attachments);
  return attachments;

};

module.exports.absolutePath = (relativePath) => {
  if (_.isEmpty(relativePath)) return;
  return `${config.baseUrl}/${path.normalize(relativePath).replace(/\\/g, "/")}`;
};

module.exports.absolutePaths = (relativePaths) => {
  if (_.isEmpty(relativePaths)) return;
  return relativePaths.map((item) => module.exports.absolutePath(item));
};

module.exports.pdfEmailAttachment = (filePath) => {
  return {
    filename: path.basename(filePath),
    path: filePath,
    contentType: 'application/pdf'
  }
};
