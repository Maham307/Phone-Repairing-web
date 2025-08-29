import mongoose from "mongoose";

const phoneSchema = new mongoose.Schema({
    name: {type:String,required:true},
    image: {type:String,required:true},
    serviceCharges:{type:String,required:true},
    category:{type:String,required:true}
})

const phoneModel = mongoose.models.phone || mongoose.model("phone", phoneSchema)

export default phoneModel;