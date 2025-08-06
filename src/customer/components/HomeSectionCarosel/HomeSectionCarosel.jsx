import React, { useState } from 'react';
import AliceCarousel from 'react-alice-carousel';
import HomeSectionCard from '../HomeSectionCard/HomeSectionCard';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'; 


function HomeSectionCarosel({data,sectionName}) {
    const [activeIndex , setActiveIndex]= useState(0)
    const responsive = {
        0: { items: 1 },
        720: { items: 3 },
        1024: { items: 5.7 },
    };
    const slidePrev = () => setActiveIndex(activeIndex - 1)
    const slideNext = () => setActiveIndex(activeIndex + 1)
    const syncActiveIndex = ({items}) => setActiveIndex(items)

    const items = data.map((item) => (
        <HomeSectionCard product={item} />
    ));
    const carouselRef = React.useRef(null);

    return (
        <div className='relative px-4 lg:px-8'>
            
            <h2 className='text-2xl font-extrabold text-gray-900 py-5'>{sectionName}</h2> {/* Example title */}
            <div className='relative p-5'>
                <AliceCarousel
                    ref={carouselRef} 
                    items={items}
                    disableButtonsControls 
                    responsive={responsive}
                    disableDotsControls
                    onSlideChanged={syncActiveIndex}
                    activeIndex={activeIndex}
                />
                {activeIndex != 0 && <button
                    variant='contained' 
                    className='z-50 bg-white p-2 rounded-full shadow-lg absolute'
                    onClick={slidePrev}
                    style={{ 
                        top: '50%', 
                        left: '0rem', 
                        transform: 'translate(-50%, -50%)',
                        color: 'black', 
                    }}
                    aria-label='previous'
                >
                    <KeyboardArrowLeftIcon sx={{ transform: 'rotate(0deg)' }} /> 
                </button>}
                <button
                    variant='contained' 
                    className='z-50 bg-white p-2 rounded-full shadow-lg absolute'
                    onClick={slideNext} 
                    style={{ 
                        top: '50%', 
                        right: '0rem',
                        transform: 'translate(50%, -50%)', 
                        color: 'black', 
                    }}
                    aria-label='next'
                >
                    <KeyboardArrowRightIcon sx={{ transform: 'rotate(0deg)' }} />
                </button>
            </div>
        </div>
    );
}

export default HomeSectionCarosel;

