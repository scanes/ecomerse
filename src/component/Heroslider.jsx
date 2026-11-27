import { Link } from 'react-router-dom'
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import bannerHero1 from '../img/banner_Hero1.jpg'
import bannerHero2 from '../img/banner_Hero2.jpg'
import bannerHero3 from '../img/banner_Hero3.jpg'
import 'swiper/css'
import 'swiper/css/pagination'

function Heroslider() {
  return (
    <div className="container">
      <Swiper
        className="hero-swiper"
        modules={[Pagination]}
        pagination={{ clickable: true }}
      >
        <SwiperSlide>
          <div className="content">
            <h4>Introducing the new</h4>
            <h3>
              Microsoft Xbox
              <br />
              360 controller
            </h3>
            <p>Windows</p>
            <Link to="/" className="btn">
              Shop now
            </Link>
          </div>
          <img src={bannerHero1} alt="Xbox promotion" />
        </SwiperSlide>
        <SwiperSlide>
          <div className="content">
            <h4>Introducing the new</h4>
            <h3>
              Microsoft Xbox
              <br />
              360 controller
            </h3>
            <p>Windows</p>
            <Link to="/" className="btn">
              Shop now
            </Link>
          </div>
          <img src={bannerHero2} alt="Xbox promotion" />
        </SwiperSlide>
        <SwiperSlide>
          <div className="content">
            <h4>Introducing the new</h4>
            <h3>
              Microsoft Xbox
              <br />
              360 controller
            </h3>
            <p>Windows</p>
            <Link to="/" className="btn">
              Shop now
            </Link>
          </div>
          <img src={bannerHero3} alt="Xbox promotion" />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default Heroslider
