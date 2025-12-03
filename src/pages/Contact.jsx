import {useState} from 'react'
import './Contact.css';

function Contact(){
  
  const [isEmailVisible, setIsEmailVisible] = useState(true);
    return(
        <div className="contact-page">
      <h1>Contact Us</h1>
      
        {isEmailVisible } 
        <button onClick={() => setIsEmailVisible(!isEmailVisible)}>
        {isEmailVisible ? 'Hide Email' : 'Show Email'}
        </button>

      
      
      
      <div className="contact-info">
        <p><strong>Business Name:</strong> CH62 Collective</p>
        <p><strong>Address:</strong> 1234 Commerce Street, Dallas, TX 75201</p>
        <p><strong>Phone:</strong> (555) 123-4567</p>
        {isEmailVisible && (
        <p><strong>Email:</strong> support@ch62shop.com</p>)}
      </div>

      <div className="contact-hours">
        <h2>Customer Support Hours</h2>
        <ul>
          <li>Mon–Fri: 9:00 AM – 6:00 PM CST</li>
          <li>Sat: 10:00 AM – 4:00 PM CST</li>
          <li>Sun: Closed</li>
        </ul>
      </div>

      <div className="contact-socials">
        <h2>Follow Us</h2>
        <p>Facebook: facebook.com/ch62shop</p>
        <p>Instagram: instagram.com/ch62shop</p>
        <p>Twitter/X: twitter.com/ch62shop</p>
      </div>
    </div>



    );
}




export default Contact
