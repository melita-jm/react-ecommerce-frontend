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

function Login() {

  const [email,SetEmail]=useState("")
  const [password,SetPassword]=useState("")

  // Show/Hide Password
  const [showPassword,setShowPassword]=useState(false);

  const nav=useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const validEmail = email.trim().toLowerCase();

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check empty email
    if(validEmail === ""){
      alert("Please enter your email address");
      return;
    }

    // Check email format
    if(!emailPattern.test(validEmail)){
      alert("Please enter a valid email address");
      return;
    }

    // Check empty password
    if(password.trim() === ""){
      alert("Please enter your password");
      return;
    }

    // Get registered users
    const userInfo = JSON.parse(localStorage.getItem("user")) || [];

    // Check registered email and password
    const filteredData = userInfo.filter((item)=>{
      return item.email.trim().toLowerCase() === validEmail
        && item.password === password;
    });

    // Invalid login credentials
    if(filteredData.length === 0){

      alert("Invalid Email Or Password");

    }else{

      const userId = filteredData[0]?.user_id;

      // Save login session
      localStorage.setItem(
        "session",
        JSON.stringify([{ user_id: userId }])
      );

      alert("Logged in Successfully");
      nav("/shop");
    }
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

      {/* Responsive Login heading */}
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
        Login
      </Box>

      <Divider
        sx={{
          width: "90%",
          maxWidth: "480px",
          margin: "10px auto"
        }}
      />

      {/* Responsive login form */}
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

        {/* Email field */}
        <TextField
          label="Email Address"
          type="text"
          id="email"
          onChange={(e)=>SetEmail(e.target.value)}
          value={email}
          fullWidth
        />

        {/* Password field with Show/Hide eye icon */}
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          id="password"
          onChange={(e)=>SetPassword(e.target.value)}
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

        {/* Responsive Login button */}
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
          Login
        </Button>

        {/* Responsive Register link */}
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
          New User ? <Link to="/register">Register</Link>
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
          By creating an account, you agree to PawPalace's{" "}
          <Link to="#">Conditions of Use</Link>
          {" "}and <Link to="#">Privacy.</Link>
        </Box>

      </Box>

    </Box>
  );
}

export default Login;