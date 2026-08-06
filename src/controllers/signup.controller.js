import { signupService } from "../services/signup.service.js"
import { sendResponse } from "../utils/sendresponse.js"
import { sendWelcomeEmail } from "../utils/email.js"


export const signup = async (req, res) => {
    const {firstName, lastName, email, password} = req.body
    try {
        if (!firstName || !lastName || !email || !password){
            return sendResponse(res, 400, "Al fields required")
        }

        if (password.length <10){
            return sendResponse(res, 400, "Password must be at least 10 charaters")
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/
        if (!passwordRegex.test(password)){
            return sendResponse(res, 400, "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character")
        }
         
        const result = await signupService({firstName, lastName, email, password})
        await sendWelcomeEmail(result.email, result.first_name)
        return sendResponse(res, 201, "User created successfully", result)
        
        
    } catch (error) {
        const message = error.message || 'something went wrong'
        return sendResponse(res, 500, message)
    }
}