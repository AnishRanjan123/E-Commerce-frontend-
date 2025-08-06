import { IconButton } from '@mui/material'
import React from 'react'
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Button } from '@headlessui/react';
const CartItem = () => {
  return (
    <div className='p-5 shadow-lg border rounded-md'>
     <div className='flex items-center'>
        <div className='w-[5rem] h-[5rem] lg:w-[9rem] lg :h-[9rem]'>
          <img className='w-full h-full object-cover object-top' src='data:image/jpeg;base64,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' alt=''/>
        </div>
        <div className='ml-5 space-y-1'>
            <p className='font-semibold'>Men Slim Mid Rise Yellow gown</p>
             <p className='opacity-70'>Size: L,yellow</p>
              <p className='opacity-70 mt-2'>Seller: B2BEnterPrises</p>
               <div className='flex space-x-5 items-center text-lg lg:text-xl text-gray-900 mt-6'>
              <p className='font-semibold'>
                Rs.299
               
               
              </p>
              <p className='opacity-50 line-through'>
                 Rs.311
              </p>
               <p className='text-green-600 font-semibold'>
                10% off
              </p>
             </div>

        </div>
       
       

     </div>
      <div className='lg:flex items-center lg:space-x-10 pt-4'>
             <div className='flex items-center space-x-2'>
              <IconButton>
                  <RemoveCircleOutlineIcon/>
              </IconButton>
              <span className='py-1 px-7 border rounded-sm'>3</span>
                   <IconButton sx={{color:"RGB(145 85 253)"}}>
              <AddCircleOutlineIcon/>
              </IconButton>
              
             </div>
             <div>
                <Button sx={{color:"RGB(145 85 253)"}}>Remove</Button>
             </div>
        </div>
    </div>
  )
}

export default CartItem