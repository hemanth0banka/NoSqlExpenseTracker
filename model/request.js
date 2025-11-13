const mongoose = require('mongoose')
const { Schema } = mongoose

const schema = new Schema({
    uuid: {
        type: String,
        required: true
    },
    active: {
        type: Boolean,
    },
    userUserId: {
        type: Schema.Types.ObjectId,
        ref: 'user'
    }
}, { timestamps: true })

module.exports = mongoose.model('request', schema)

/**const {DataTypes} = require('sequelize')
const sequelize = require('../util/db.js')
const request = sequelize.define('request',{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    uuid : {
        type : DataTypes.STRING,
        allowNull : false
    },
    active : {
        type : DataTypes.BOOLEAN,
    },
})
module.exports = request*/