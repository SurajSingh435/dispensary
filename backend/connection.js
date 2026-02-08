const mongoose = require('mongoose')
mongoose.connect('mongodb+srv://bt22cse001:EhpF9Ez6B6gxCW4L@cluster0.39ggi2v.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(res=>{
        console.log('DataBase is connected successfully');
    }).catch(err=>{
        console.log(err)
    });


// mongoose.connect("") -> return a promise. so that's why we handle it. 