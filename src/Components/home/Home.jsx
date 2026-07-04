import { PiGlobeHemisphereEastFill } from "react-icons/pi";
import ScrollLink from '../links/ScrollLink';
import { RiTelegram2Fill} from "react-icons/ri";
import homeImg from '../../assets/home-img.png';
import Booking from "./Booking";

import './home.css';
const Home = () => {
  return (
    <section className="home section">
      <div className="home-container container grid">
      <h3 className="home-subtitle">
        <PiGlobeHemisphereEastFill />
        Let's Start Your Journey
      </h3>
      <h1 className="home-title">
      Your Journey Begins Here - Find, Book, Travel!
      </h1>
      <p className="home-description">
        Discover, plan, and book unforgettable journey with our expert
        recommendations and travel inspiration.

      </p>

      
      <ScrollLink 
      to="about" 
      name="About Us" 
      className='button button-white'
      >
         
        <RiTelegram2Fill className='button-icon'/>
      </ScrollLink>
        
        </div>
      
      <img src={homeImg} alt="" className="home-img"/>
     

      <Booking icon={<RiTelegram2Fill/>} />
   
    </section>
  )
}

export default Home