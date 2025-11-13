const data = require('../model/data.js')
const { Op } = require('sequelize')
const postService = async (token, start, end) => {
  try {
    const startDate = new Date(start)
    startDate.setHours(0, 0, 0, 0)
    const endDate = new Date(end)
    endDate.setHours(23, 59, 59, 999)

    const d = await data.find({
      userUserId: token.userId,
      createdAt: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    })

    return d
  } catch (e) {
    throw e
  }
}
module.exports = { postService }