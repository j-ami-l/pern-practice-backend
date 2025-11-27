import express from "express"
import helmet from "helmet"
import morgan from "morgan";
import cors from "cors"
import dotenv from "dotenv"
import pool from "./config/db.js"
import userRouter from './routes/user.routes.js'
import errorHandler from "./middlewares/errorHandaler.js";
import createUserTable from "./data/creatusertable.js";

dotenv.config();

const app = express();
app.use(cors())
app.use(express.json({ type: ['application/json', 'text/plain'] }));
app.use(express.urlencoded({ extended: true }));

// Debug middleware
app.use((req, res, next) => {
    console.log('=== Incoming Request ===');
    console.log('Method:', req.method);
    console.log('URL:', req.url);
    console.log('Content-Type:', req.get('Content-Type'));
    console.log('Body:', req.body);
    console.log('======================');
    next();
});

//app.use(helmet()); // helmet is a security middleware that helps you protect your app by setting various HTTP headers
app.use(morgan("dev")); // log the requests



const PORT = process.env.PORT || 5000



app.use('/api' , userRouter)


app.use(errorHandler)
createUserTable()

app.get('/', async (req , res)=>{
    const result = await pool.query("SELECT current_database()")
    res.send(`the database name is : ${result.rows[0].current_database}`)
})


app.listen(PORT , ()=>{
    console.log(`Server is running on port ${PORT}`)
})


