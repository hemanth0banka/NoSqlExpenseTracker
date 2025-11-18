const dotenv = require('dotenv').config();
const express = require('express')
const app = express()
const cors = require('cors')
const compression = require('compression')
const fs = require('fs')
const path = require('path')
const morgan = require('morgan')
const mongoose = require('mongoose')
const login = require('./routes/login.js')
const signup = require('./routes/signup.js')
const expenses = require('./routes/expenses.js')
const ai = require('./routes/ask.js')
const pro = require('./routes/pro.js')
const rank = require('./routes/rank.js')
const progress = require('./routes/progress.js')
const forgot = require('./routes/forgot.js')
const download = require('./routes/download.js')
const tokenValidator = require('./middlewares/tokenValidator.js')
const errorHandler = require('./middlewares/errorHandler.js')
const port = 1000
const logs = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' })

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use(cors({
    origin : '*'
}))
app.use(morgan('combined', { stream: logs }))
app.use(compression())
console.log('Server is Running...')
app.get('/', (req, res) => {
    res.status(200).sendFile(path.join(__dirname, 'public', 'pages', 'login.html'))
})
app.get('/home', (req, res) => {
    res.status(200).sendFile(path.join(__dirname, 'public', 'pages', 'home.html'))
})
app.use('/login', login)
app.use('/signup', signup)
app.use('/forgot', forgot)

app.use(tokenValidator)
app.use('/expenses', expenses)
app.use('/pro', pro)
app.use('/ask', ai)
app.use('/rank', rank)
app.use('/progress', progress)
app.use('/download', download)
app.use((req, res, next) => {
    const error = new Error('page not found')
    error.statusCode = 404
    next(error)
});
app.use(errorHandler);

(async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/Expenses')
        console.log('DataBase Connected ...')
        app.listen(port, () => {
            console.log(`Listening at http://localhost:${port}`)
        })
    }
    catch (e) {
        console.log(e)
    }
})()