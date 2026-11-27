import Product from './Product'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import './Slideproduct.css'

function Slideproduct({ data = [], title }) {
  
    return (
      <>
    <div className='slideproduct'>
                <div className="container">
              <div className="top-slider">
                        <h2>{title}</h2>
        <p>Lorem ipsum dolor sit amet consectetur.</p>      
                    </div>
                    
        </div>
          <Swiper slidesPerView={5} navigation={true} modules={[Navigation]} className="mySwiper">
            {data.map((item) => (
              <SwiperSlide key={item.id}>
                <Product data={item} />
              </SwiperSlide>
            ))}
                    
                   
   
      </Swiper>  
           
           
     </div>
    </>
  )
}

export default Slideproduct;
