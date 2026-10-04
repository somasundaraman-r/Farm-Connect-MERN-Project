const mongoose=require('mongoose');
const userSchema=mongoose.Schema({
    userName:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:{
            validator:(v)=>/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v),
            message:`{VALUE} is not a valid email address!`
        }
    },
    mobile:{
        type:String,
        required:true,
        unique:true,
        validate:{
            validator:(v)=>/^\d{10}$/.test(v),
            message:`{VALUE} is not a valid mobile number!`
        }
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true
    }
},{timestamps:true})


module.exports=mongoose.model('User',userSchema);
