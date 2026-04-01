'use strict';

const express = require('express');
const path = require('path');

module.exports = function (app) {
  app.use("/public", express.static(path.join(__dirname, '../../public')));
  // view engine setup
  app.set('views', path.join(__dirname, '../../src/views'));
  app.set('view engine', 'hbs');
};
