import React from 'react';
import AddressCard from '../AddressCard/AddressCard';
import OrderTracker from './OrderTracker';
import { Box, Grid } from '@mui/material';
import { deepPurple } from '@mui/material/colors';
import StarBorderIcon from '@mui/icons-material/StarBorder';

const OrderDetails = () => {
  return (
    <div className='px:5 lg:px-20'>
      <div>
        <h1 className='font-semibold text-xl py-6'>
          Delivery Address
        </h1>
        <AddressCard />
      </div>
      <div className='py-20'>
        <OrderTracker activeStep={3} />
      </div>
      <div className='space-y-5'>
        {[1, 1, 1, 1, 1].map((item, index) => (
          <div key={index} className='shadow-xl rounded-md p-5 border flex items-center justify-between'>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={8}>
                <div className='flex items-center space-x-4'>
                  <img
                    className='w-[5rem] h-[5rem] object-cover object-top'
                    src='https://rukminim1.flixcart.com/image/612/612/xif0q/kurta/l/f/r/xl-k-spl668-yellow-sg-leman-original-imagznqcrahgq9rf.jpeg?q=70'
                    alt=''
                  />
                  <div className='space-y-2 ml-5'>
                    <p className='font-semibold'>
                      Mens kurta
                    </p>
                    <p className='space-x-5 opacity-50 text-xs font-semibold'>
                      <span>
                        Color:Yellow
                      </span>
                      <span>
                        Size:M
                      </span>
                    </p>
                    <p>Seller: lirea Fashion</p>
                    <p>Rs.1099</p>
                  </div>
                </div>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ color: deepPurple[500], display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                  <StarBorderIcon sx={{ fontSize: "2rem" }} className='px-2' />
                  <span>
                    Rate & Review Product
                  </span>
                </Box>
              </Grid>
            </Grid>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderDetails;
