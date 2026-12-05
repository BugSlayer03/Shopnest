import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoute.js'
import orderRouter from './routes/orderRoute.js'
import connectCloudinary from './config/cloudinary.js'
import productRouter from './routes/productRoute.js'

const app=express()
const port=process.env.PORT || 4000

connectDB()
connectCloudinary()

//middlewares
app.use(express.json())
app.use(cors({
    origin: [
        "https://shopnest-frontend-ten.vercel.app",
        "https://shopnest-admin-psi.vercel.app"
    ],
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

//api endpoints
app.use('/api/user',userRouter)
app.use('/api/order', orderRouter);
app.use('/api/product', productRouter)

app.get('/',(req,res)=>{
    res.send("API working")
})

app.listen(port,()=>console.log("Server started on port : " + port))