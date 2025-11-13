import { Box, Button, Typography } from '@mui/material';
import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom';

const Contact = () => {
    const navigate = useNavigate();
  return (
    <Box>
    <Typography variant='h3'>Welcome to contact page </Typography>
     <Button 
     variant='contained' 
     color='secondary'
      onClick={() => {
      Navigate("/")
      }}
      >
        go to Dashboard</Button>
  </Box>
  )
}

export default Contact;
