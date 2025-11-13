import { Typography } from '@mui/material';
import React from 'react'

const CustomTypography = () => {
  return (
    <div>
      <Typography variant="h1">Heading 1</Typography>
      <Typography variant="h2">Heading 2</Typography>
      <Typography variant="h3">Heading 3</Typography>
      <Typography variant="h4">Heading 4</Typography>
      <Typography variant="h5">Heading 5</Typography>
      <Typography variant="h5">Heading 6</Typography>
      <Typography variant='body1'>Body1(Default)</Typography>
      <Typography variant='body2'>Body2(Default)</Typography>
      <Typography variant='subtitle1'>subtitle1</Typography>
      <Typography variant='subtitle2'>subtitle2</Typography>
    </div>
  );
};

export default CustomTypography;

