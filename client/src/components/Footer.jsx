import React from 'react'
import { assets } from '../assets/assets'
const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-10
    py-3 mt-20'>
        <img src={assets.logo} alt="" width={150}/>
        <p className='flex-1 border-l pl-4 border-gray-600  border-gray-600text-sm
        text-gray-600 max-sm:hidden'>Copyright @DakshCodes | All right reserved</p>
        <div className='flex gap-2.5'>  
            <a
              href="https://www.facebook.com/profile.php?id=100009809193199"
              target="_blank"
              rel="noopener noreferrer">
              <img src={assets.facebook_icon} alt="Facebook"width={35}/>
            </a>
            <a
              href="https://www.twitter.com/DakshCh25444936"
              target="_blank"
              rel="noopener noreferrer">
              <img src={assets.twitter_icon} alt=""width={35}/>
            </a>
            <a
              href="https://www.instagram.com/daksh_chauhan3452"
              target="_blank"
              rel="noopener noreferrer">
              <img src={assets.instagram_icon} alt=""width={35}/>
            </a>
        </div>
    </div>
  )
}

export default Footer