import Logo from '../../assets/logo2.png'
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { links } from '../../Data';
import ScrollLink from '../links/ScrollLink';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { footerGallery } from '../../Data';
import './footer.css';

const Footer = () => {
  return (
   <footer className="footer">
    <div className="footer-container container grid">
      <div>
        <a href="/" className="footer-logo">
        <img src={Logo} alt='' className='footer-logo-img '/>
        </a>

        <p className='footer-description'>
          Not Yet Seen
        </p>

        <div className='footer-socials'>

          <a 
          href='https://www.facebook.com/share/1DGdZZFvMY/' 
          target='_blank' 
          className='footer-social-link'>
        <FaFacebookF />
        </a>

        <a 
          href='https://www.instagram.com/juliet.okenwa.98?igsh=bndtZGtqMDB6N2Rz' 
          target='_blank' 
          className='footer-social-link'>
        <FaInstagram />
        </a>

        <a 
          href='https://x.com/' 
          target='_blank' 
          className='footer-social-link'>
        <FaXTwitter />
        </a>


        </div>
      </div>

      <div>
        <h3 className='footer-title'>Quick Links</h3>
      
      <ul className='footer-links grid'>
      {links.map((link, index) => {
            return(
              <li className='footer-item' key={index}>
                <ScrollLink to={link} name={link} className='footer-link' />
              </li>
            )
      })}
      </ul>
      

      </div>

      <div>
        <h3 className='footer-title'>Contact</h3>

        <div className='footer-contact grid'>
        <div className='footer-item'>
          <FaMapMarkerAlt className='footer-icon'/>
          <p className='footer-info'>
            News Engeering Dawaki Abuja
          </p>
          </div>

        <div className='footer-item'>
          <FaPhoneAlt className='footer-icon'/>
          <p className='footer-info'>
            08132247251
          </p>
          </div>

        <div className='footer-item'>
          <FaEnvelope className='footer-icon'/>
          <p className='footer-info'>
            okenwajuliet79@gmail.com
           </p>

        </div>
        </div>
      </div>

      <div>
        <h3 className='footer-title'>Gallery</h3>

        <div className='footer-gallery grid'>
          {footerGallery.map((footerGallery, index) => {
          return(
            <img src={footerGallery} 
            alt=''
            className='footer-img'
            key={index}
            />
          )
        })}

        </div>
      </div>
      
    </div>

   </footer>
  )
}

export default Footer