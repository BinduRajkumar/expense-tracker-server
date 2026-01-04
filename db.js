import mongoose from "mongoose";
//const MONG0_URI = "mongodb://localhost:27017/crud"
const MONG0_URI = "mongodb+srv://bindurjain160_db_user:Bindu0705@cluster0.bpgsgs5.mongodb.net/expense"

const connectDb = async () => {
    try {
        await mongoose.connect(MONG0_URI)
        console.log("MongoDb connected")
    } catch (error) {
        console.log(error)
    }
}
export default connectDb   