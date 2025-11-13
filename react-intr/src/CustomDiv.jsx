import { Box, Button, Stack } from '@mui/material'
import React from 'react'

const CustomDiv = () => {
  return (
    <Box>
        <Stack spacing={2} 
        direction="row"
        justifyContent="center"
        alignItems="center"
        >
      <Button variant="contained" color='success'>
        add friend
      </Button>

      <Button variant="contained" color='error'>
        remove friend
      </Button>
      </Stack>
    </Box>
  )
}

export default CustomDiv
