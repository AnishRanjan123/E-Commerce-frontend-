import React from 'react'
import MainCarosel from '../../components/HomeCarosel/MainCarosel'
import HomeSectionCarosel from '../../components/HomeSectionCarosel/HomeSectionCarosel'
import { mens_kurta } from '../../../Data/mens_kurta'

function HomePage() {
  return (
    <div>
        <MainCarosel/>
    <div>
        <HomeSectionCarosel data={mens_kurta} sectionName={"Mens Kurta"}/>
         <HomeSectionCarosel data={mens_kurta} sectionName={"Mens Shoe"}/>
          <HomeSectionCarosel data={mens_kurta} sectionName={"Mens Shirt"}/>
           <HomeSectionCarosel data={mens_kurta} sectionName={"Womens Saree"}/>
            <HomeSectionCarosel data={mens_kurta} sectionName={"Womens Dress"}/>
    </div>
    </div>
   
  )
}

export default HomePage