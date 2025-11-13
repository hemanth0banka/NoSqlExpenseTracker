const express = require('express')
const route = express.Router()
const control = require('../controller/download.js')
route.get('/',control.getControl)
module.exports = route