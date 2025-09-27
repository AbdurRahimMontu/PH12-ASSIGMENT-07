import { Menu } from 'lucide-react';
import React, { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const handleClick =()=> {
    setOpen(!open)
  }
  return (
   <div className='bg-white text-black shadow-xl py-5 '>
     <div className='w-11/12 mx-auto'>
      <div className=' flex justify-between items-center'>
        <h2 className='text-xl font-bold'>Cs-Ticket System</h2>
        <div>
          <Menu className='md:hidden cursor-pointer ' color="red" size={28}  onClick={handleClick}/>
          <ul className='hidden md:flex items-center gap-3'>
            <a className='font-semibold' href="">Home</a>
            <a className='font-semibold' href="">FAQ</a>
            <a className='font-semibold' href="">Changing</a>
            <a className='font-semibold' href="">Blog</a>
            <a className='font-semibold' href="">Download</a>
            <a className='font-semibold' href="">Contact</a>
            <a className='py-2 px-4 text-white bg-linear-[125deg,#632EE3_5.68%,#9F62F2_88%]'>+ New Ticket</a>
         </ul>
        </div>
      </div>
      {open && (
        <ul className=' space-y-1 py-2 pt-5 text-center md:hidden'>
          <a className='nav-link ' href="">Home</a>
          <a className='nav-link ' href="">FAQ</a>
          <a className='nav-link ' href="">Changing</a>
          <a className='nav-link ' href="">Blog</a>
          <a className='nav-link ' href="">Download</a>
          <a className='nav-link ' href="">Contact</a>
          <a className='py-2 px-4 w-full cursor-pointer block text-white bg-linear-[125deg,#632EE3_5.68%,#9F62F2_88%]'>+ New Ticket</a>
        </ul>
      )}
    </div>
   </div>
  );
};

export default Navbar;
