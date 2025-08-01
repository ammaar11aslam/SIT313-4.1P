import React from 'react';
import { Box, Typography, Button, TextField, Grid } from '@mui/material';

function Header() {
  return (
    <Box
      sx={{
        bgcolor: '#e0e0e0',        
        p: 1,
        borderBottom: '1px solid #ccc',
      }}
    >
      <Grid container alignItems="center">
       
        <Grid item xs={2}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 'bold', ml: 2 }}
          >
            DEV@Deakin
          </Typography>
        </Grid>

       
        <Grid item xs={8}>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search..."
            sx={{
              width: '100%',
              bgcolor: 'white',
              borderRadius: 1,
            }}
          />
        </Grid>

        
        <Grid
          item
          xs={2}
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 2,
            pr: 2,
          }}
        >
          <Button sx={{ color: 'black', fontWeight: 'bold' }}>Post</Button>
          <Button sx={{ color: 'black', fontWeight: 'bold' }}>Login</Button>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Header;
