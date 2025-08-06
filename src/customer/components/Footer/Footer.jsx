import React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link'; // Import Link for attribution links

const Footer = () => {
  return (
    <div className='bg-black text-white mt-10'>
      <Grid container justifyContent="center" spacing={30} sx={{ py: 4 }}>
        
        {/* First Column */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography className='pb-5' variant='h6'>
            Company
          </Typography>
          <Grid container direction="column" spacing={1}>
            <Grid item><Button color='inherit'>About</Button></Grid>
            <Grid item><Button color='inherit'>Blog</Button></Grid>
            <Grid item><Button color='inherit'>Jobs</Button></Grid>
            <Grid item><Button color='inherit'>Partners</Button></Grid>
          </Grid>
        </Grid>
        
        {/* Second Column */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography className='pb-5' variant='h6'>
            Solutions
          </Typography>
          <Grid container direction="column" spacing={1}>
            <Grid item><Button color='inherit'>Marketing</Button></Grid>
            <Grid item><Button color='inherit'>Analytics</Button></Grid>
            <Grid item><Button color='inherit'>Commerce</Button></Grid>
            <Grid item><Button color='inherit'>Insights</Button></Grid>
          </Grid>
        </Grid>

        {/* Third Column */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography className='pb-5' variant='h6'>
            Documentation
          </Typography>
          <Grid container direction="column" spacing={1}>
            <Grid item><Button color='inherit'>Guides</Button></Grid>
            <Grid item><Button color='inherit'>API Status</Button></Grid>
          </Grid>
        </Grid>

        {/* Fourth Column */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography className='pb-5' variant='h6'>
            Legal
          </Typography>
          <Grid container direction="column" spacing={1}>
            <Grid item><Button color='inherit'>Claim</Button></Grid>
            <Grid item><Button color='inherit'>Privacy</Button></Grid>
            <Grid item><Button color='inherit'>Terms</Button></Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Copyright and Attribution Section */}
      <Grid className='pt-20' item xs={12}>
        <Typography variant='body2' component='p' align='center'>
          &copy; 2023 My Company. All rights reserved.
        </Typography>
        <Typography variant='body2' component='p' align='center'>
          Made with love by Me.
        </Typography>
        <Typography variant='body2' component='p' align='center'>
          Icons made by{' '}
          <Link href='https://www.freepik.com' color='inherit' underline='always'>
            Freepik
          </Link>
          {' '}from{' '}
          <Link href='https://www.flaticon.com' color='inherit' underline='always'>
            www.flaticon.com
          </Link>
        </Typography>
      </Grid>
    </div>
  );
};

export default Footer;
