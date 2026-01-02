const express = require("express")
const axios = require("axios")
const cors =require('cors')
require("dotenv").config();


const app = express()

app.use(cors())


const invokeurl="https://ai.api.nvidia.com/v1/genai/stabilityai/stable-diffusion-3-medium"


const API_KEY = process.env.API_KEY


app.use(express.json())


app.post('/generate-our-image-brotha...',async (req,res) =>{
   try{
       const responce = await axios.post(invokeurl,req.body,{
        headers:{
            "Authorization":`Bearer ${REACT_APP_API_KEY}`,
            "Accept":"application/json",
        }
       })
       
       res.json(responce.data)
   } catch(error){
       res.status(500).send({error:"API Request not succesful"})
   }
})



const PORT = 1312
app.listen(PORT,()=>console.log("server is running brotha..."))