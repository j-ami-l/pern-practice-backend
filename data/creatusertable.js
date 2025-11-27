import pool from "../config/db.js";


const createUserTable = async () => {
    const queryText = `
        CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
    `;
    try{
        pool.query(queryText);
        console.log("user table created");
        
    }catch{
        console.log("not created");
        
    }
}

export default createUserTable;