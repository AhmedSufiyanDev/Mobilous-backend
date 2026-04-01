'use strict';

const mongoose = require('mongoose');

let departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    status: {
        type: Number,
        default: 1,
    },
}, { toJSON: { virtuals: true, getters: true }, timestamps: true }
);

module.exports.Department = mongoose.model('department', departmentSchema);
