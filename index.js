import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connectDB from './database/dbConfig.js'

import mentorRouter from './routers/mentorRouter.js';
import studentRouter from './routers/studentRouter.js';


dotenv.config();

const app = express();

app.use ( cors());
app.use ( express.json());

await connectDB();

app.use('/api/mentor', mentorRouter);
app.use('/api/student', studentRouter);

app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});

const PORT = process.env.PORT || 5000;

app.listen (PORT , ()=>{
    console.log(`Server listening on port ${PORT}`)
})