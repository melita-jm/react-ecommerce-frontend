import React from 'react';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        boxSizing: 'border-box',
        padding: {
          xs: '15px 10px',
          sm: '18px 15px',
          md: '20px 0'
        }
      }}
    >

      <Divider
        sx={{
          width: '90%',
          margin: '0 auto 20px auto',
          color: 'black'
        }}
      />

      <Typography
        variant="body2"
        align="center"
        color="textSecondary"
        sx={{
          fontSize: {
            xs: '12px',
            sm: '13px',
            md: '14px'
          },
          overflowWrap: 'break-word'
        }}
      >
        &copy; 2024 PawPalace. All rights reserved.
      </Typography>

    </Box>
  );
}

export default Footer;