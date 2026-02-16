const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully");
    }catch(error){
        console.log("MongoDB connection error: ",error);
        process.exit(1);
    }
};

connectDB();

const noteRoutes = require('./routes/noteRoutes');
app.use('/api/notes',noteRoutes);

app.get('/',(req,res)=>{
    res.send("Server is running");
})

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`);
});