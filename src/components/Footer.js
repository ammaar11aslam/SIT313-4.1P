import React from 'react';
import { Box, Typography, Grid, TextField, Button, Link } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

function Footer() {
  return (
    <Box component="footer" sx={{ mt: 5, bgcolor: '#00695c', color: 'white' }}>
      
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: '#004d40',
          p: 2,
        }}
      >
        <Typography variant="h6" sx={{ mr: 2 }}>
          SIGN UP FOR OUR DAILY INSIDER
        </Typography>
        <TextField
          variant="outlined"
          placeholder="Enter your email"
          size="small"
          sx={{ bgcolor: 'white', borderRadius: 1, mr: 1 }}
        />
        <Button variant="contained" color="secondary">
          Subscribe
        </Button>
      </Box>

      
      <Grid
        container
        spacing={3}
        justifyContent="center"  
        textAlign="center"       
        sx={{ p: 3 }}
      >
        <Grid item xs={12} md={4}>
          <Typography variant="h6">Explore</Typography>
          <Link href="#" color="inherit" display="block">Home</Link>
          <Link href="#" color="inherit" display="block">Questions</Link>
          <Link href="#" color="inherit" display="block">Articles</Link>
          <Link href="#" color="inherit" display="block">Tutorials</Link>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6">Support</Typography>
          <Link href="#" color="inherit" display="block">FAQs</Link>
          <Link href="#" color="inherit" display="block">Help</Link>
          <Link href="#" color="inherit" display="block">Contact Us</Link>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6">Stay connected</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 1 }}>
            <FacebookIcon />
            <TwitterIcon />
            <InstagramIcon />
          </Box>
        </Grid>
      </Grid>

      
      <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#004d40' }}>
        <Typography variant="body2">DEV@Deakin 2025</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 1 }}>
          <Link href="#" color="inherit">Privacy Policy</Link>
          <Link href="#" color="inherit">Terms</Link>
          <Link href="#" color="inherit">Code of Conduct</Link>
        </Box>
      </Box>
    </Box>
  );
}

export default Footer;
