'use strict';

const mongoose = require('mongoose');
const utils = require('../../utils');
const { Department } = require('../department/model');
const { ServiceSchema } = require('./serviceSchema');

let technologySchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
    },
    banner: {
        type: String,
        default: null
    },
    heading1: {
        type: String,
        trim: true,
    },
    para1: {
        type: String,
        trim: true,
    },
    heading2: {
        type: String,
        trim: true,
    },
    para2: {
        type: String,
        trim: true,
    },
    heading3: {
        type: String,
        trim: true,
    },
    para3: {
        type: String,
        trim: true,
    },
    image3: {
        type: String,
        default: null
    },
    service_heading: {
        type: String,
        trim: true,
    },
    service_para: {
        type: String,
        trim: true,
    },
    services: [],
    department_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Department.modelName,
    },
    status: {
        type: Number,
        default: 1,
    },
}, { toJSON: { virtuals: true, getters: true }, timestamps: true }
);

module.exports.Technology = mongoose.model('technology', technologySchema);
