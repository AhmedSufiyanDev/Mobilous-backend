'use strict';

const mongoose = require('mongoose');
const utils = require('../../utils');
const { Technology } = require('../technology/model');

let contactUsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        required: true,
    },
    mobile_no: {
        type: String,
        required: true,
        trim: true,
    },
    company_name: {
        type: String,
        trim: true
    },
    message: {
        type: String,
        required: true,
        trim: true
    },
    technology_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Technology.modelName,
    },
    status: {
        type: Number,
        default: 1,
    },
}, { toJSON: { virtuals: true, getters: true }, timestamps: true }
);

module.exports.ContactUs = mongoose.model('contact_us', contactUsSchema);
