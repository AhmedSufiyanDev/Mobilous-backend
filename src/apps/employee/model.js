'use strict';

const mongoose = require('mongoose');
const utils = require('../../utils');
const { Department } = require('../department/model');

let employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        unique: [true, utils.AppMessages.ALREADY_EXISTS],
        trim: true,
        lowercase: true,
        required: true,
    },
    mobile_no: {
        type: String,
        required: true,
        trim: true,
    },
    image: {
        type: String,
        default: null
    },
    rating: {
        type: String,
        required: true,
        trim: true,
    },
    reviews: {
        type: String,
        trim: true,
        default: null
    },
    location: {
        type: String,
        required: true,
        trim: true,
    },
    skills: {
        type: String,
        required: true,
        trim: true,
    },
    from_rate: {
        type: String,
        required: true,
        trim: true,
    },
    to_rate: {
        type: String,
        required: true,
        trim: true,
    },
    job_title: {
        type: String,
        required: true,
        trim: true,
    },
    english_level: {
        type: String,
        required: true,
        trim: true,
    },

    description: {
        type: String,
        required: true,
        trim: true,
    },
    department_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Department.modelName,
    },
    is_expert: {
        type: Number,
        default: 0,
    },
    status: {
        type: Number,
        default: 1,
    },
}, { toJSON: { virtuals: true, getters: true }, timestamps: true }
);

module.exports.Employee = mongoose.model('employee', employeeSchema);
