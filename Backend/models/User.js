import mongoose from "mongoose";

const Userschema = mongoose.Schema({
    email:{
        type: String,
        required:true, 
        unique:true
    }
},{
    timestamps:true
}
)

export const Usermodal = mongoose.model("Usermodal",Userschema);