const express = require('express');

const app = express()


//routing
app.get('/',(req,res)=>{
    res.send('hello server start hogaya hai')

})
app.get('/about',(req,res)=>{
    res.send('this is About Page')
})

app.get('/home',(req,res)=>{
    res.send('This is Home page')
})



app.listen(3000,()=>{
    console.log('server running..')
})