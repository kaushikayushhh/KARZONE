import mongoose from 'mongoose';

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://Ayush2501:Ayush2501@cluster0.uraizvb.mongodb.net/?appName=Cluster0')
    .then(()=>console.log("DB connected"))
}