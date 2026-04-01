'use strict';

const winston = require('winston');
const mongoose = require('mongoose');
const config = require("../../config/default.conf");
const { Department } = require('../apps/department/model');
const { Employee } = require('../apps/employee/model');
const { Education } = require('../apps/education/model');
const { Technology } = require('../apps/technology/model');
const { EmployeeTechnology } = require('../apps/emp_tech/model');

// Seed Data
const departmentData = require('./seed/department.json');
const employeeData = require('./seed/employee.json');
const educationData = require('./seed/education.json');
const technologyData = require('./seed/technology.json');
const empTechData = require('./seed/emp_tech.json');

//mongoose.set('useCreateIndex', true);

// CAPTURE APP TERMINATION / RESTART EVENTS
// To be called when process is rest>arted or terminated
let gracefulShutdown = (msg, callback) => {
  mongoose.connection.close(() => {
    winston.error(`Mongoose disconnected through ${msg}`);
    callback();
  });
};

async function seedDepartment() {
  try {
    const data = await Department.find();
    if (data.length <= 0) {
      await Department.insertMany(departmentData);
    }
  } catch (error) {
    console.error('Error seeding department: ', error);
  }
}
seedDepartment();

async function seedEmployee() {
  try {
    const data = await Employee.find();
    if (data.length <= 0) {
      await Employee.insertMany(employeeData);
    }
  } catch (error) {
    console.error('Error seeding employee: ', error);
  }
}
seedEmployee();

async function seedEducation() {
  try {
    const data = await Education.find();
    if (data.length <= 0) {
      await Education.insertMany(educationData);
    }
  } catch (error) {
    console.error('Error seeding education: ', error);
  }
}
seedEducation();

async function seedTechnology() {
  try {
    const data = await Technology.find();
    if (data.length <= 0) {
      await Technology.insertMany(technologyData);
    }
  } catch (error) {
    console.error('Error seeding technology: ', error);
  }
}
seedTechnology();

async function seedEmpTechnology() {
  try {
    const data = await EmployeeTechnology.find();
    if (data.length <= 0) {
      await EmployeeTechnology.insertMany(empTechData);
    }
  } catch (error) {
    console.error('Error seeding employee technology: ', error);
  }
}
seedEmpTechnology();

module.exports = function () {
  const db = config.db;
  if (config.debug) mongoose.set('debug', true);
  mongoose.connect(db, { useNewUrlParser: true })
    .then(() => winston.info(`Connected to ${db}`))
    .catch(err => winston.error(err));

  mongoose.connection.on('disconnected', () => {
    console.log(`Mongoose ${db} disconnected`);
  });

  // For nodemon restarts
  process.once('SIGUSR2', () => {
    gracefulShutdown('nodemon restart', () => {
      process.kill(process.pid, 'SIGUSR2');
    });
  });

  // For app termination
  process.on('SIGINT', () => {
    gracefulShutdown('app termination', () => {
      process.exit(0);
    });
  });

  // For Heroku app termination
  process.on('SIGTERM', () => {
    gracefulShutdown('Heroku app termination', () => {
      process.exit(0);
    });
  });
};
