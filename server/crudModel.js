import mongoose, { mongo } from 'mongoose'


const crudSchema = new mongoose.Schema({
    name:{type:String},
    email:{type:String, unique:true},
    skills:{type:[String]},
    degree:{type:String},
    salary:{type:Number},
},{
    timestamps:true
})

const crudModel = mongoose.model("CRUD PREP", crudSchema)
export default crudModel