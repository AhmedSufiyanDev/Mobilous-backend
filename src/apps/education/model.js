'use strict';

const mongoose = require('mongoose');
const { Employee } = require('../employee/model');

let educationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    from_year: {
        type: String,
        required: true,
    },
    to_year: {
        type: String,
        required: true,
    },
    school: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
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

module.exports.Education = mongoose.model('education', educationSchema);
