import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {Link} from 'react-router-dom';
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Divider from '@mui/material/Divider';


function Login() {

  const [email,SetEmail]=useState("")
  const [password,SetPassword]=useState("")
  const [userInfo,setUserInfo]=useState()
 
  
  const nav=useNavigate();


  useEffect(()=>{
    const data=JSON.parse(localStorage.getItem("user"))
    setUserInfo(data)   //sets data to userInfo state var

  },[])


 
  //console.log(user)
  

  const handleSubmit =(e) => {   
    e.preventDefault();  //prevents default loading

    const filteredData=userInfo.filter((item)=>{
      return item.email==email && item.password==password      //email of local storage ==state var or entered
    })
    console.log("filtered data",filteredData)

    if(filteredData.length==0){                                //if it returns empty array then not registered
      
   alert("Invalid Email Or Password")


    }else{
      
   alert("Loged in  Successfully")
   nav("/shop")
   const userId = filteredData[0]?.user_id;
   console.log("userid",userId)
   localStorage.setItem("session",JSON.stringify([{ user_id: userId }])) 
    }
  };

  return (
    <div>
      
      <h5 style={{marginLeft:"770px",marginTop:"35px",fontFamily:"arial",color:'#3e76f5',fontSize:"30px"}}>Login</h5>
    <Divider sx={{width:"25%" , margin:'10px auto 10px 630px'}}></Divider>
      
   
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
        justifyContent:'center'
      
      }}
      // noValidate
      // autoComplete="off"
    >
       <form >
      <div>  
      <TextField label="Email Address" type="text" id="email" onChange={(e)=>SetEmail(e.target.value)} value={email} /> 
      <TextField  label="Password" type="password" id="password" onChange={(e)=>SetPassword(e.target.value)} value={password} />

     </div>
      <Button variant="outlined" type='submit'  style={{ width: '310px',margin:"20px  0 0 100px" }} onClick={handleSubmit}>Login</Button>
      <div style={{marginTop:'40px', textAlign:"center"}}>New User ? <Link to="/register" underline="hover" >Register</Link></div> <br />
     <div className="continue" style={{marginTop:"20px", marginBottom:'125px'}}>By creating an account, you agree to PawPalace's <Link to="#" underline="hover">Conditions of Use </Link>
      and <Link to="#" underline="hover"> Privacy.</Link></div>
      </form>
        </Box>
    </div>
  );
}

export default Login