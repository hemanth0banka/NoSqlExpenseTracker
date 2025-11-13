const d = require('../model/data.js')
const downloads = require('../model/downloads.js')
const { S3 } = require('aws-sdk')
const getService = async (token) => {
    try {
        const r = await d.find({userUserId: token.userId})
        const s3 = new S3({ accessKeyId: process.env.aws_accesskey, secretAccessKey: process.env.aws_secretkey })
        const params = {
            Bucket: process.env.aws_bucket,
            Key: `Expenses/${token.userId}/${new Date().toISOString()}.txt`,
            Body: JSON.stringify(r),
            ACL: 'public-read'
        }
        const response = await s3.upload(params).promise()
        const result = await new downloads({
            urls: response.Location,
            userUserId: token.userId,
        })
        await result.save();
        return response
    }
    catch (e) {
        throw e
    }
}
module.exports = { getService }