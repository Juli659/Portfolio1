import SectionTitle from '../title/SectionTitle';
import { RiArrowLeftDoubleFill, RiArrowRightDoubleFill, RiTelegram2Fill, RiCalendar2Fill } from "react-icons/ri";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { tours } from '../../Data';
import ScrollLink from '../links/ScrollLink';
import Stars from './Stars';

import 'swiper/css';
import 'swiper/css/navigation';

import './tours.css';


const Tours = () => {
  return (
    <section className="tours container section">
      <div className="category-header">
        <SectionTitle 
        subtitle='Epic Adventures Tour'
        title='Select Your Tour' 
        description='Get great walks, we make your travel very easy'
        />

        <div className='swiper-btns'>
          <button className='swiper-btn prev-btn'>
        <RiArrowLeftDoubleFill />
        </button>

        
          <button className='swiper-btn next-btn'>
        <RiArrowRightDoubleFill/>
        </button>
        </div>
      </div>
       <Swiper 
       slidesPerView={1}
       spaceBetween={12}
       grabCursor={true}
       loop={true}
       navigation={{
        nextEl: '.next-btn',
        prevEl: '.prev-btn'
       }} 
       modules={[Navigation]} 
       breakpoints={{
          
          768: {
            slidesPerView: 2,
            
          },
          1024: {
            slidesPerView: 3,
            
          },
          1208: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
       className="mySwiper">
        {tours.map(({img, title, location, days, price, stars}, index) => {
          return (
          <SwiperSlide className='tour-item' key={index}>
            <img src={img} alt='' className='tour-img'/>

            <div className='tour-details'>
              <Stars stars={stars}/>
          <h3 className='tour-title'>{title}</h3>
          <p className='tour-location'>{location}</p>

          <hr className='tour-seperator' />

          <div className='tour-days'>
            <RiCalendar2Fill className='tour-icon'/>
            {days}
            </div>

            <div className='tour-bottom'>
              <p>
                <span className='tour-price'>{price}</span>
              <span className='tour-person'>/Person</span>
              </p>

              <ScrollLink to="about" name="More Details" className='button'>
         
        <RiTelegram2Fill className='button-icon'/>
      </ScrollLink>

            </div>
          </div>
          </SwiperSlide>
          )
        })}
        
        
      </Swiper>
      
    </section>
  )
}

export default Tours