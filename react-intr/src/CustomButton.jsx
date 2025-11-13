import { Box, Button, IconButton, Typography } from '@mui/material';
import React from 'react'
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const CustomButton = () => {
  return (
    <Box style={{ display: "flex", flexDirection:"column", gap: "1rem"}}>
        <Typography variant="h3">Button variant</Typography>
      <Button variant="contained">contained</Button>
      <Button variant="outlined">outlined</Button>
      <Button variant="text">text</Button>

      <Typography variant="h3">Button color</Typography>
      <Button variant="contained" color="success">
        success
        </Button>
      <Button variant="contained" color="error">
        error
        </Button>
      <Button variant="contained" color="primary">
        primary</Button>
        <Button variant="contained" color="info">
        info</Button>
        <Button variant="contained" sx={{ background: "teal"}}>
        info</Button>

        <Typography variant='h3'>Buttons with icon</Typography>

        <Button startIcon={<EditIcon/>} variant="contained" color="success">
        edit
        </Button>
        <Button endIcon={<DeleteOutlineIcon/>} variant="contained" color="error">
        delete
        </Button>

        <Typography variant="h3">Icon Button</Typography>
        <IconButton color='secondary'>
            <LocationOnIcon/>
        </IconButton>

        <Button 
        variant="outlined"
         color="warning" 
         onClick={()=>{
            // alert("I am Clicked");
            console.log("Clicked");
        }}
        >
            Add friend
        </Button>
    </Box>
  )
}

export default CustomButton;
