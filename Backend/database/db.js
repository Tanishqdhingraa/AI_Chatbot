import mongoose from "mongoose";

async function connectdb(){
    try {
        mongoose.connect(process.env.mongo_url)
        .then(()=>{
            console.log(`👋 Database connectd successfully `);
        })
    } catch (error) {
            console.log(`Any error occured in db connection `,error);
        
    }
}

export default connectdb;