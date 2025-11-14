import React from 'react';
import logo from "../assets/logocar.png";
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaMapMarkedAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import { footerStyles as styles } from '../assets/dummyStyles';
import { GiCarKey } from "react-icons/gi";

const Footer = () => {
  const socialIcons = [FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube];

  return (
   <footer className={styles.container}>
  <div className={styles.topElements}>
    <div className={styles.circle1}/>
    <div className={styles.circle2}/>
    <div className={styles.roadLine}/>
  </div>

  <div className={styles.innerContainer}>
    <div className={styles.grid}>
      <div className={styles.brandSection}>
        <Link to='/' className="flex items-center">
          <div className={styles.logoContainer}>
            <img src={logo} alt="Karzone Logo" className={styles.logoImg}/>
            <span className={styles.logoText}>KARZONE</span>
          </div>
        </Link>

        <p className={styles.description}>
          Premium car rental service with the latest models and exceptional customer services.
        </p>

        <div className={styles.socialIcons}>
          {socialIcons.map((Icon, i) => (
            <a href="#" key={i} className={styles.socialIcons}>
              <Icon />
            </a>
          ))}
        </div>
      </div>

{/* Quick link */}


          <div className={styles.sectionTitle}>
  <h3 className={styles.sectionTitle}>
    Quick Links
    <span className={styles.underline}></span>
  </h3>
  <ul className={styles.linkList}>
    {['Home','Cars','Contact us'].map((link, i) => (
      <li key={i}>
        <a
          href={link === "Home" ? '/' : link === "Contact us" ? '/contact' : '/cars'}
          className={styles.linkItem}
        >
          <span className={styles.bullet}></span> {link}
        </a>
      </li>
    ))}
  </ul>
</div>

{/* Contact */}

<div className={styles.contactSection}>
  <h3 className={styles.sectionTitle}>
    Contact Us
    <span className={styles.underline}></span>
  </h3>

  <ul className={styles.contactList}>
    <li className={styles.contactItem}>
      <FaMapMarkedAlt className={styles.contactIcon} />
      <span>123 Drive Avenue, Auto City, CA 90201</span>
    </li>

    <li className={styles.contactItem}>
      <FaPhone className={styles.contactIcon} />
      <span>+91 8273986787</span>
    </li>

    <li className={styles.contactItem}>
      <FaEnvelope className={styles.contactIcon} />
      <span>kaushik.ak8171@gmail.com</span>
    </li>
  </ul>


    <div className={styles.hoursContainer}>
        <h4 className={styles.hoursTitle}>Business Hours</h4>
        <div className={styles.hoursText}>
                <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                <p>Saturday: 9:00 AM - 6:00 PM</p>
                <p>Sunday: 10:00 AM - 4:00 PM</p>
        </div>
    </div>

</div>



{/* Newsletter  */}

<div>
    <h3 className={styles.sectionTitle}>
        NewsLetter
        <span className={styles.underline}></span>
    </h3>
    <p className={styles.newsletterText}>Subscribe for special offers and updates</p>

    <form className='space-y-3'>
        <input type="email" placeholder='Your Email Address' className={styles.input} />
        <button type="submit" className={styles.subscribeButton}>
            <GiCarKey className="mr-2 text-lg sm:text-xl"/>
            Subscribe Now
        </button>
    </form>

</div>
</div>


<div className={styles.copyright}>
    <p>&copy; {new Date().getFullYear()} KARZONE. All rights reserved</p>
    <p className='mt-3 md:mt-0'>
        Designed by
        Ayush kaushik
    </p>
</div>

  </div>
</footer>

  );
};

export default Footer;
