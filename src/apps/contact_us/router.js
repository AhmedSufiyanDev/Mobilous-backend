'use strict';

const express = require('express');
const mongoose = require('mongoose');
var ObjectId = require('mongodb').ObjectID;
const router = express.Router({});
const _ = require('lodash');
const utils = require('../../utils');
const { ContactUs } = require('./model');
const config = require("../../../config/default.conf");
const nodemailer = require('nodemailer');

router.post('/', async (req, res) => {
    try {
        const newContact = new ContactUs({
            name: req.body.name,
            email: req.body.email,
            mobile_no: req.body.mobile_no,
            company_name: req.body.company_name,
            technology_id: req.body.technology_id,
            message: req.body.message,
            status: 1
        });
        const savedContact = await newContact.save();
        sendMail('hassandanial500@gmail.com',[],['hassan.danial@rockvillegroup.com'], savedContact);
        utils.sendJSONresponse(res, utils.Status.CREATED, 'Operation Successful');
    } catch (error) {
        console.log('error', error);
        utils.sendJSONresponse(res, utils.Status.INTERNAL_SERVER_ERROR, "Internal Server Error");
    }
});


function sendMail(to, cc, bcc, data) {
    const transporter = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "2084cee7da0844",
            pass: "1137b7d82e2486"
        }
        // service: 'Gmail',
        // auth: {
        //   user: config.eMailer.email,
        //   pass: config.eMailer.password
        // }
    });

    const mailOptions = {
        from: "2084cee7da0844",
        to: to,
        cc: cc, // Add the CC email address here
        bcc: bcc, // Add the BCC email address here
        subject: 'Contact Us Form Submission',
        text: `
          Name: ${data.name}
          Mobile No: ${data.mobile_no}
          Company Name: ${data.company_name}
          Required Service: ${data.department_id}
          Email: ${data.email}
          Message: ${data.message}
        `
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
           return console.log('Error sending email:', error);
        } else {
            console.log('Email sent:', info.response);
        }
    });

}

module.exports = router;