import React from 'react'
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';


function Footer() {
  return (
    <div>
        <footer  style={{ position: 'sticky', bottom: 0, width: '100%' }}>
      <div className="container" style={{padding: '20px 0' }}>
      <Divider sx={{ width: '90%', margin: '0 auto 20px auto', color:"black" }} /> 
        <Typography variant="body2" align="center" color="textSecondary">
          &copy; 2024 PawPalace. All rights reserved.
        </Typography>
      </div>
    </footer>
    </div>
  )
}

export default Footer