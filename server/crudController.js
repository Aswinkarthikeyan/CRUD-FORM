import crudModel from "./crudModel.js"

export const addData = async(req, res)=>{
    try {
        const {name, email, skills, degree, salary} = req.body

        if(!name || !email || !skills || !degree || !salary){
            res.status(404).json({msg:"Please Enter all fields!"})
            return
        }

        const checkUser = await crudModel.findOne({email})

        if(checkUser){
            res.status(404).json({msg:"Email already exists!"})
            return
        }

        const add = await crudModel.create({name, email, skills, degree, salary})

        res.status(201).json({msg:"Data Added!"})

    } catch (error) {
        res.status(500).json({msg:"Something went wrong!"})
        console.log(error.message);
        
    }
}


export const getData = async(req, res)=>{
    try {
        const get = await crudModel.find()
        res.status(200).json({msg:"Data fetched!", get})
    } catch (error) {
        res.status(500).json({msg:"Something went wrong!"})
        console.log(error.message);
    }
}


export const updateData = async(req, res)=>{
    try {
        const {id} = req.params
        const updates = req.body

        const update = await crudModel.findByIdAndUpdate(
            id,
            updates,
            {returnDocument:"after", runValidators:true}
        )

        if(!update){
            return res.status(404).json({msg:"Data not found!"})
        }

        res.status(200).json({msg:"Data updated!", update})
    } catch (error) {
        res.status(500).json({msg:"Something went wrong!"})
        console.log(error.message);
    }
}


export const deleteData = async(req, res)=>{
    try {
        const {id} = req.params
        const deleted = await crudModel.findByIdAndDelete(id)

        if(!deleted){
            return res.status(404).json({msg:"Data not found!"})
        }

        res.status(200).json({msg:"Data deleted!", deleted})
    } catch (error) {
        res.status(500).json({msg:"Something went wrong!"})
        console.log(error.message);
    }
}