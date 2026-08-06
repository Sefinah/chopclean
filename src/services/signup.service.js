import { pool } from "../config/db.js"
import bcrypt from 'bcrypt'

export const signupService = async (data) => {
const emailExists = await pool.query('Select * from users WHERE email = $1', [data.email])
if (emailExists.rows.length > 0){
throw new Error('Email already exist')
    }
const hashedPassword = await bcrypt.hash(data.password, 10)
const result = await pool.query(`
        INSERT INTO users (first_name, last_name, email, password, role)
        VALUES ($1, $2, $3, $4, $5) RETURNING id, first_name, last_name, email`,
        [data.firstName, data.lastName, data.email, hashedPassword, 'user'])
return result.rows[0]
}