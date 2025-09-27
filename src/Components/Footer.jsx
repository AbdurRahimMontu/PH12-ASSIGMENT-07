import React from 'react';
import twitter from '../assets/twitter.png'
import linkedIn from '../assets/linkedin.png'
import facebook from '../assets/facebook.png'
import gmail from '../assets/gmail.png'

const Footer = () => {
    return (
        <div className='py-10'>
            <div className='grid md:grid-cols-3 grid-cols-1 gap-10 w-11/12 mx-auto '>
                <div>
                    <h2 className='text-xl pb-2'>CS — Ticket System</h2>
                    <p className='text-justify'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                {/*  */}
                <div className='grid grid-cols-2 gap-5'>
                    <div>
                        <h2 className='text-xl pb-2'>Company</h2>
                        <ul className='flex flex-col gap-2'>
                            <a href="">About Us</a>
                            <a href="">Our Mission</a>
                            <a href="">Contact Sales</a>
                        </ul>
                    </div>
                    <div>
                        <h2 className='text-xl pb-2'>Services</h2>
                        <ul className='flex flex-col gap-2'>
                            <a href="">Products & Services</a>
                            <a href="">Customer Stories</a>
                            <a href="">Download Apps</a>
                        </ul>
                    </div>
                </div>
                {/*  */}
                <div className='grid grid-cols-2'>
                    <div>
                        <h2 className='text-xl pb-2'>Information</h2>
                        <ul className='flex flex-col gap-2'>
                            <a href="">Privacy Policy</a>
                            <a href="">Terms & Conditions</a>
                            <a href="">Join Us</a>
                        </ul>
                    </div>
                    <div>
                        <h2 className='text-xl pb-2'>Social Links</h2>
                        <ul className='space-y-2'>
                            <a className='flex gap-2 items-center ' href=""> <img className='w-5 h-5 rounded-full' src={twitter} alt="" /> @CS — Ticket System</a>
                            <a className='flex gap-2 items-center ' href=""> <img className='w-5 h-5 rounded-full' src={linkedIn} alt="" /> @CS — Ticket System</a>
                            <a className='flex gap-2 items-center ' href=""> <img className='w-5 h-5 rounded-full' src={facebook} alt="" /> @CS — Ticket System</a>
                            <a className='flex gap-2 items-center ' href=""> <img className='w-5 h-5 rounded-full' src={gmail} alt="" /> support@cst.com</a>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;