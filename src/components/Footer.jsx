import React from 'react'
import { IoMail } from "react-icons/io5";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


const Footer = () => {
  return (
    <div className='bg text-center text-light p-5'>
      <h4>Contact Us</h4>
      <h6><IoMail className='fs-4' />rBuilder@gmail.com</h6>
      <h6><MdOutlinePhoneAndroid className='fs-4' />6382313685</h6>
      <br />
      <h5>Connect with Us</h5>
      <div className='d-flex justify-content-center align-items-center'>
        {/* Icons */}
      </div>
      <FaWhatsapp className='fs-4 me-3' />
      <FaInstagram className='fs-4 me-3' />
      <FaLinkedin className='fs-4 me-3'  />
      <p>Designed & built with ❤️ using React</p>
    </div>
  )
}

export default Footer
