const express = require('express')
const noteModel=require('./models/note.model')
const path = require('path')
const { log } = require('console')
const app = express()

app.use(express.json())

app.use(express.static("./public"))

app.post('/api/notes', async (req,res)=>{
   const {title,description}=req.body
   const note = await noteModel.create({title,description})

   res.status(201).json({
    message : "Note Created scuccessfully",
    note
   })
})

app.get('/api/notes',async (req,res)=>{
    const notes = await noteModel.find()
    res.status(200).json({
        message : "notes fetched successfully",
        notes
    })
})

app.patch('/api/notes/:${id}', async(req,res)=>{
      const id = req.params.id
      const {description}= req.body
      const note = await noteModel.findByIdAndUpdate(id,{description})
      res.status(200).json({
        message : "Note updated successfully",
        note
      })
})

app.delete('/api/notes/:${id}', async(req,res)=>{
    const id = req.params.id
    const note = await noteModel.findByIdAndDelete(id)
    res.status(200).json({
        message:"note deleted successfully",
        note
    })
})

app.use('*name',(req,res)=>{
   res.sendFile(path.join(__dirname,"..","/public/index.html"))
})

module.exports=app