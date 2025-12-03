import { assets } from '../../assets/images/assets';
import './Footer.css';

export default function Footer(){
    return(
        <div className='footer' id='footer'>
            <div className="footer-content">
               <div className="footer-content-left">
             <img src={assets.logo}/>
             <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Saepe velit commodi natus veniam dolorum deserunt id aliquid dolorem, expedita labore tempore at quos doloribus sequi maiores dolore dicta soluta esse debitis repudiandae voluptate cum dolores. Atque quaerat deserunt sint aliquid?</p>
              <div className="footer-social-icons">
              <img src={assets.facebook_icon}/>
                 <img src={assets.twitter_icon}/>
                    <img src={assets.linkedin_icon}/>
              </div>
               </div>
               <div className="footer-content-center">
             <h2>COMPANY</h2>
             <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
             </ul>
               </div>
               <div className="footer-content-right">
                   <h2>GET IN TOUCH</h2>
                   <u>
                    <li>+1-212-456-7890</li>
                    <li>contact@tomato.com</li>
                   </u>
               </div>
            </div>
            <hr/>
            <p className="footer-copyright"> Copyright 2025 &copy; Tomato.com - All Right Reserved.</p>
        </div>
    )
}