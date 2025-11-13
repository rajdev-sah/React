import { Box, Button, Typography, Stack } from '@mui/material';
import React from 'react'

const CustomDiv = () => {
  return (
    <Box>
      <Stack spacing={2} direction="row" justifyContent="center" textAlign="center">
        <Typography variant="h3">stack</Typography>
        <Button variant="contained" color="success">add friend</Button>
        <Button variant="contained" color="error">remove friend</Button>

      </Stack>
    </Box>
      
    
  )
}

export default CustomDiv;
