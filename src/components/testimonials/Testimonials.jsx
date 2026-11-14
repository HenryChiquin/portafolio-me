import React from 'react'
import "./testimonials.css"
import {Data} from "./Data"

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';

 

const Testimonials = () => {
  return (
    <section className="testimonial container section" id="testimonial">
        <h2 className="section__title">Empresas </h2>
        <span className="section__subtitle">Empresas donde he laborado</span>

        <Swiper className="testimonial__container"
            loop={true}
            slidesPerView={1}
            slidesPerGroup={1}
            grabCursor={true}
            spaceBetween={24}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              576: {
                slidesPerView: 2
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 40,
              },
            }}
            modules={[Pagination]}
        >
            {Data.map(({id, image, initials, title, description, link, current})=>{
              
              
                return(
                    <SwiperSlide className='testimonial__card' key={id} >
                        {image ? <img src={image} alt={`Logo de ${title}`} className={`testimonial__img${current ? ' testimonial__img--cofino' : ''}`} /> :
                          <span className="testimonial__initials" aria-hidden="true">{initials}</span>}
                        
                        <h3 className="testimonial__name">{link ? <a href={link} target="_blank" rel="noreferrer">{title}</a> : title}</h3>
                        {current && <span className="testimonial__current">Empresa actual</span>}
                        
                        <p className="testimonial__description">{description} </p>
                    </SwiperSlide>
                )
            })}
        </Swiper>
    </section>
  )
}

export default Testimonials
