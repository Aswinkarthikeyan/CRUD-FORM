import mongoose from "mongoose";

const CONNECT_DB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`DB Connected to ${conn.connection.host}`);
    } catch (error) {
        console.log("Couldn't connect to the DB!");
        process.exit(1)
    }
}

export default CONNECT_DB