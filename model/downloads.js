const mongoose = require('mongoose')
const { Schema } = mongoose

const schema = new Schema({
    urls: {
        type: String,
        required: true,
    },
    userUserId: {
        type: Schema.Types.ObjectId,
        ref: 'user'
    }
}, { timestamps: true })

module.exports = mongoose.model('downloads', schema)

/** 
const { DataTypes } = require('sequelize')
const sequelize = require('../util/db.js')
const downloads = sequelize.define('downloads', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    urls: {
        type: DataTypes.STRING,
        allowNull: false
    }
})
module.exports = downloads
*/