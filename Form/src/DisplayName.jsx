import { Box, Button, TextField, Typography } from '@mui/material';
import React, { useState } from 'react'

const DisplayName = () => {
// let userName ="Rajdev";

const [userName, setuserName]= useState("Rajdev")
  return (
    <Box>
      <Typography variant='h3'>Display your name</Typography>

      <Typography variant='h4'>{userName}</Typography>

      <TextField
      label= "Name"
      onChange={(event) => {
        setuserName(event.target.value);
        
      }}
      />
      {/* <Button
      onClick={() => {
        setuserName("Rajdev")
      }}
       variant='contained'
        color='warning'>
            reset</Button> */}

      
    </Box>
  );
};

export default DisplayName;
