import { Box, Typography } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column"}}>
      <Typography variant='h3'>Welcome to dashboard </Typography>
      <Link to="/contact">go to contact</Link>
      <Link to="https://www.google.com">google</Link>
    </Box>
  );
};

export default Dashboard;
