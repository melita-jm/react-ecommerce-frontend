import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {Link} from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import Divider from '@mui/material/Divider';


function Register() {

  // 1. Initial values
  const [username,setUsername]=useState("")
  const [email,setEmail]=useState("")   
  const [password,setPassword]=useState("")   

  
  const nav=useNavigate();

  //2. To check the space available in local storage
  let initialinfo;
  if(localStorage.getItem("user") === null){
    initialinfo = []
  }else{
    initialinfo = JSON.parse(localStorage.getItem("user"))
  }

  const [userinfo,setUserinfo]=useState(initialinfo)

  // 3.Handle submit fnc
  const handleSubmit = async(e) => {   
   e.preventDefault();  //prevents default loading

   var user_id = 1;
   user_id = userinfo.length> 0 ? userinfo[userinfo.length - 1]["user_id"] + 1 : user_id;
   
   const new_userData = { 
    user_id:user_id,
    username:username,
    email:email,
    password:password
   };
   console.log("new",new_userData)
   setUserinfo([...userinfo,new_userData]);
   
   await localStorage.setItem("user",JSON.stringify(userinfo))

   alert("Registered Successfully")
   nav("/login")
  };

  useEffect(()=>{
   localStorage.setItem("user", JSON.stringify(userinfo)) //7. use Effect 
  },[userinfo])

  return (
    <div>
      <h5 style={{marginLeft:"720px",marginTop:"35px",fontFamily:"arial",color:'#3e76f5',fontSize:"30px"}}>Register</h5>
      <Divider sx={{width:"32%" , margin:'10px auto 10px 570px'}}></Divider>
   
    <Box
      component="form"
      sx={{
        '& .MuiTextField-root': { m: 1, width: '95%' },
        width: "40%",
        maxWidth: '100%',
         marginTop:"10px",
         marginLeft:"495px",
        padding:"20px",
        display:"flex",
        flexDirection:"column",
        gap:"15px",
        alignItems:"center",
        justifyContent:'center',
        //fontFamily:"arial"
      
      }}
      // noValidate
      // autoComplete="off"
    >
       
      <div>  
      <TextField  label="User Name" type="text" id="username"  onChange={(e)=>setUsername(e.target.value)} value={username}/>
      <TextField label="Email Address" type="text" id="email" onChange={(e)=>setEmail(e.target.value)}  value={email}/> 
      <TextField label="Password" type="password" id="password" onChange={(e)=>setPassword(e.target.value)}  value={password}/> 
     </div>
      <Button variant="outlined" type='submit'  style={{ width: '400px' }} onClick={handleSubmit}>Create Account</Button>

      <div>Already have an account? <Link to="/login" underline="hover" >Login</Link></div> <br />
     <div className="continue" style={{marginBottom:'75px'}} >By creating an account, you agree to PawPalace's <Link to="#" underline="hover">Conditions of Use </Link>
      and <Link to="#" underline="hover"> Privacy.</Link></div>
 
        </Box>
      

    </div>
  );
}

export default Register