'use strict';

const mongoose = require('mongoose');
const utils = require('../../utils');
const { Technology } = require('../technology/model');
const { Employee } = require('../employee/model');

let employeeTechnologySchema = new mongoose.Schema({
    technology_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Technology.modelName,
    },
    employee_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Employee.modelName,
    },
    status: {
        type: Number,
        default: 1,
    },
}, { toJSON: { virtuals: true, getters: true }, timestamps: true }
);

module.exports.EmployeeTechnology = mongoose.model('emp_tech', employeeTechnologySchema);
