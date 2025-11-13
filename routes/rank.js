const express = require('express')
const route = express.Router()
const control = require('../controller/rank.js')
route.get('/',control.getControl)
module.exports = route