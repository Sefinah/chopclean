import { Pool } from "pg";
import { logger } from "../utils/logger.js";
import dotenv from "dotenv";
import { commentTable, foodTable, likeTable, mealPlansTable, progressTable, userTable, waterTrackerTable, weightTrackerTable } from "../models/createusertable.js";
dotenv.config();


export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    ssl: { rejectUnauthorized: false }
})


export const isDbConnected = async () =>{
    try {
        const res = await pool.query ("SELECT NOW()")
        console.log('db connected', res.rows[0])
        logger.info('db connected')
    } catch (error) {
        console.log("db not connected", error.message)
    }
}


export const createTable = async () => {
    const client = await pool.connect()
    try {
        await client.query(userTable)
        console.log('user table created')
        await client.query(foodTable)
        console.log('food table created')
        await client.query(mealPlansTable)
        console.log('meal plan table created')
        await client.query(weightTrackerTable)
        console.log('weight tracker table created')
        await client.query(waterTrackerTable)
        console.log('water tracker table created')
        await client.query(progressTable)
        console.log('progress table created')
        await client.query(likeTable)
        console.log('like table created')
        await client.query(commentTable)
        console.log('comment table created')

    } catch (error) {
        console.log('error from createtable', error)
    }finally{
        client.release()
    }
}