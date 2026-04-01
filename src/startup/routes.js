"use strict";

const express = require("express");
const bodyParser = require("body-parser");  
const contactUs = require("../apps/contact_us/router");  
const department = require("../apps/department/router");  
const employee = require("../apps/employee/router");  
const education = require("../apps/education/router");  
const technology = require("../apps/technology/router");  
var csrf = require('csurf');
const error = require("../middleware/error");
const notFound = require("../middleware/not-found");
var cookieParser = require('cookie-parser');
const utils = require('../utils'); 

var parseForm = bodyParser.urlencoded({ extended: false });
var expiryDate = new Date(Date.now() + 60 * 60 * 1000) // 1 hour
var csrfProtection = csrf({ cookie: true,sameSite:'lax',expires: expiryDate })

module.exports = function (app) {
  app.use(cookieParser())
  app.use(express.json({limit: '5mb'}));
  app.use(bodyParser.urlencoded({limit: '5mb', extended: true }));
  
  app.route('/api/csrf').get(csrfProtection,function (req, res){ 
    return utils.sendJSONresponse(res, utils.Status.OK,"CSRF token",{'csrfToken':req.csrfToken()} );
  });

  
  app.use("/api/contactUs", contactUs);  
  app.use("/api/department", department);  
  app.use("/api/employee", employee);  
  app.use("/api/education", education);  
  app.use("/api/technology", technology);  
  app.disable("x-powered-by");
  app.use(notFound);
  app.use(error);
};
