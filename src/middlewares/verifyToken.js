
import jwt from 'jsonwebtoken'
import { sendResponse } from '../utils/sendresponse.js'

export const verifyToken = async (req, res, next) =>{
    const secret = process.env.JWT_SECRET
    try {
        const authorization = req.headers.authorization
        if(!authorization){
            return sendResponse(res, 401, "No authorization header")
        }
        const token = authorization.split(" ")[1]
        if (!token){
            return sendResponse(res, 401, "Token not found")
        }
        const decodeToken = jwt.verify(token, secret)
        req.user = decodeToken.user
        next()
    } catch (error) {
        throw error
    }
}