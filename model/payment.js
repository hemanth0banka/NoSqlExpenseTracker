const mongoose = require('mongoose')
const { Schema } = mongoose

const schema = new Schema({
    orderId: {
        type: String
    },
    paymentSessionId: {
        type: String
    },
    orderAmount: {
        type: String
    },
    orderCurrency: {
        type: String
    },
    paymentStatus: {
        type: String
    },
    userUserId: {
        type: Schema.Types.ObjectId,
        ref: 'user'
    }
}, { timestamps: true })

module.exports = mongoose.model('payment', schema)




/** const {DataTypes} = require('sequelize')
const sequelize = require('../util/db.js')
const payment = sequelize.define('payment',{
    orderId :{
        type : DataTypes.STRING
    },
    paymentSessionId : {
        type : DataTypes.STRING
    },
    orderAmount : {
        type : DataTypes.INTEGER
    },
    orderCurrency : {
        type : DataTypes.STRING
    },
    paymentStatus : {
        type : DataTypes.STRING
    }
})
module.exports = payment */