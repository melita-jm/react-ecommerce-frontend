import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {Link} from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Divider from '@mui/material/Divider';

// Added for password visibility
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

function Register() {

  // 1. Initial values
  const [username,setUsername]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  // Show/Hide Password
  const [showPassword,setShowPassword]=useState(false);

  const nav=useNavigate();

  // 2. Handle submit function
  const handleSubmit = (e) => {
    e.preventDefault();

    const validUsername = username.trim();
    const validEmail = email.trim().toLowerCase();

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Username validation
    if(validUsername === ""){
      alert("Please enter your username");
      return;
    }

    if(validUsername.length < 3){
      alert("Username must contain at least 3 characters");
      return;
    }

    // Email validation
    if(validEmail === ""){
      alert("Please enter your email address");
      return;
    }

    if(!emailPattern.test(validEmail)){
      alert("Please enter a valid email address");
      return;
    }

    // Get existing registered users
    const userinfo = JSON.parse(localStorage.getItem("user")) || [];

    // Check whether email is already registered
    const existingUser = userinfo.some((item)=>{
      return item.email.trim().toLowerCase() === validEmail;
    });

    if(existingUser){
      alert("Email already registered. Please login.");
      return;
    }

    // Password validation
    if(password.trim() === ""){
      alert("Please enter your password");
      return;
    }

    if(password.length < 8){
      alert("Password must contain at least 8 characters");
      return;
    }

    if(!/[A-Z]/.test(password)){
      alert("Password must contain at least one uppercase letter");
      return;
    }

    if(!/[a-z]/.test(password)){
      alert("Password must contain at least one lowercase letter");
      return;
    }

    if(!/[0-9]/.test(password)){
      alert("Password must contain at least one number");
      return;
    }

    if(!/[^A-Za-z0-9\s]/.test(password)){
      alert("Password must contain at least one special character");
      return;
    }

    // Generate unique user ID
    const user_id = userinfo.length > 0
      ? Math.max(...userinfo.map(item => item.user_id)) + 1
      : 1;

    const new_userData = {
      user_id: user_id,
      username: validUsername,
      email: validEmail,
      password: password
    };

    // Save new user along with existing users
    const updatedUsers = [...userinfo,new_userData];

    localStorage.setItem("user",JSON.stringify(updatedUsers));

    alert("Registered Successfully");
    nav("/login");
  };

  return (

    // Responsive main container
    <Box
      sx={{
        flex: 1,
        width: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",

        padding: {
          xs: "20px 10px",
          sm: "25px 15px",
          md: "20px 0"
        }
      }}
    >

      {/* Responsive Register heading */}
      <Box
        component="h5"
        sx={{
          textAlign: "center",
          marginTop: "0px",
          marginBottom: "10px",
          fontFamily: "arial",
          color: '#3e76f5',

          fontSize: {
            xs: "24px",
            sm: "28px",
            md: "30px"
          }
        }}
      >
        Register
      </Box>

      <Divider
        sx={{
          width: "90%",
          maxWidth: "480px",
          margin: "10px auto"
        }}
      />

      {/* Responsive registration form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          '& .MuiTextField-root': {
            width: '100%',
            minWidth: 0
          },

          width: {
            xs: "100%",
            sm: "90%"
          },

          maxWidth: "480px",
          margin: "10px auto",

          padding: {
            xs: "10px",
            sm: "15px",
            md: "20px"
          },

          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",

          gap: {
            xs: "12px",
            sm: "15px",
            md: "15px"
          },

          alignItems: "center",
          justifyContent: "center"
        }}
      >

        {/* Username field */}
        <TextField
          label="User Name"
          type="text"
          id="username"
          onChange={(e)=>setUsername(e.target.value)}
          value={username}
          fullWidth
        />

        {/* Email field */}
        <TextField
          label="Email Address"
          type="text"
          id="email"
          onChange={(e)=>setEmail(e.target.value)}
          value={email}
          fullWidth
        />

        {/* Password field with Show/Hide eye icon */}
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          id="password"
          onChange={(e)=>setPassword(e.target.value)}
          value={password}
          fullWidth

          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  onClick={()=>setShowPassword(prev=>!prev)}
                  onMouseDown={(e)=>e.preventDefault()}
                  type="button"
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />

        {/* Responsive Create Account button */}
        <Button
          variant="outlined"
          type="submit"
          sx={{
            width: "100%",
            maxWidth: "310px",

            marginTop: {
              xs: "15px",
              sm: "20px",
              md: "20px"
            },

            fontSize: {
              xs: "13px",
              sm: "14px",
              md: "14px"
            },

            padding: {
              xs: "10px",
              sm: "8px",
              md: "5px 15px"
            }
          }}
        >
          Create Account
        </Button>

        {/* Responsive Login link */}
        <Box
          sx={{
            marginTop: {
              xs: "20px",
              sm: "25px",
              md: "30px"
            },

            textAlign: "center",

            fontSize: {
              xs: "14px",
              sm: "15px",
              md: "16px"
            }
          }}
        >
          Already have an account?
          {" "}
          <Link to="/login">
            Login
          </Link>
        </Box>

        {/* Responsive Conditions and Privacy text */}
        <Box
          className="continue"
          sx={{
            marginTop: {
              xs: "15px",
              sm: "20px",
              md: "30px"
            },

            marginBottom: "0px",
            textAlign: "center",
            width: "100%",

            fontSize: {
              xs: "12px",
              sm: "14px",
              md: "16px"
            },

            lineHeight: 1.6,
            overflowWrap: "break-word"
          }}
        >
          By creating an account, you agree to PawPalace's
          {" "}
          <Link to="#">
            Conditions of Use
          </Link>
          {" "}and{" "}
          <Link to="#">
            Privacy.
          </Link>
        </Box>

      </Box>

    </Box>
  );
}

export default Register;