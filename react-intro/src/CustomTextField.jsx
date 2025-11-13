import { CircularProgress, FormHelperText, LinearProgress, TextField } from '@mui/material';
import React from 'react'

const CustomTextField = () => {
  return (
    <div>
      <TextField
         required
         label="Name"
         onChange={(event) => {
          console.log(event.target.value);
         }}
      />
      <FormHelperText error>Name is required</FormHelperText>
      <CircularProgress color="secondary" />
      <LinearProgress color="success"/>
      <div>
      <TextField
      required
      label="email"
      onChange={(event) => {
        console.log(event.target.value);
      }}
      />
      <FormHelperText error> Email is required</FormHelperText>
      <CircularProgress color="primary"/>
      <LinearProgress color="warning"/>
      </div>
    </div>
    
    
  );
};

export default CustomTextField;
