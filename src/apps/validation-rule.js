'use strict';

const Joi = require('joi');

exports.ValidationRule = {
  objectId: Joi.objectId(),
  textShort: Joi.string().min(0).max(25),
  textMedium: Joi.string().min(0).max(50),
  textLong: Joi.string().min(0).max(256),
  text: Joi.string().min(0),
  number: Joi.number().min(0),
  firebase: Joi.number().min(0),
  cnic: Joi.string().max(15).label('CNIC'),
  password: Joi.string().min(6).max(50).label('Password'),
  mobileNo: Joi.string().min(13).max(13).label('Mobile No'),
  email: Joi.string().email().label('Email'),
  username: Joi.string().max(50).label('Username'),
  role: Joi.number().integer().min(1).max(5).label('Role'),
  dateTime: Joi.date(),
  any: Joi.any()
};
