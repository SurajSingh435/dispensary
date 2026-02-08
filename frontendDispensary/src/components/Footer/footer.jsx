import React from 'react'
import './footer.css'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import LanguageIcon from '@mui/icons-material/Language';
import CloudIcon from '@mui/icons-material/Cloud';

const Footer = () => {

    const todayDate = new Date

  return (
    <div className='footer'>
        <div className='footer-left'>
            <img className='footer-logo' src="https://nituk.ac.in/nituk/images/nituk_logo.png" alt="" />
            <div className='footer-text-white'>National Institute of Technology</div>
            <div className='footer-text-white'>Uttarakhand</div>
            <div className='footer-text-small'>Srinagar, Pauri(Garhwal)-23424</div>
            <div className='footer-text-small'><LocalPhoneIcon/>1346-257400</div>
            <div className='footer-text-small'><LanguageIcon/>https://nituk.ac.in/</div>
        </div>

        <div className='footer-center'>
                <div className='important-link'>Important Links</div>
                <a href='https://www.nituk.ac.in/anti-ragging-initiative/home' target='_blank'>Anti-Ragging Initiative</a>
                <a href='https://www.nituk.ac.in/career-counselling-and-placement/home' target='_blank'>Career Counselling and Placement Section</a>
                <a href='https://www.nituk.ac.in/right-to-informations' target='_blank'>Right To Information</a>
                <a href='https://www.nituk.ac.in/special-cell' target='_blank'>Special Cell</a>
                <a href='https://www.nituk.ac.in/grievance-cell' target='_blank'>Grievance Cell</a>
                <a href='https://nituk.ac.in/nituk-contact' target='_blank'>Contact Us</a>
                <a href='https://nituk.ac.in' target='_blank'>College Official Website</a>
        </div>

        <div className='footer-right'>
            <div className='footer-right-name'><CloudIcon/>NIT Uttarakhand</div>
            <div className='today-date-footer'>{todayDate.toDateString()}</div>

        </div>
    </div>
  )
}

export default Footer
