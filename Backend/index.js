import express from 'express'
import dotenv from 'dotenv'
import connectdb from './database/db.js'
import UserRoutes from './routes/user.js'



dotenv.config()
const app = express()

app.use(express.json())

const port =  process.env.port; 

connectdb()

//routes
app.use("/api/v1/user",UserRoutes);

app.listen(port,()=>{
    console.log(`🤞 Server is Runnning on http://localhost:${port}`);
    
})