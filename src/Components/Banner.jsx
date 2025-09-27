import React from 'react';
import vector1 from '../assets/vector1.png'
import vector3 from '../assets/vector3.png'
const Banner = () => {
    return (
        <div className='w-11/12 mx-auto gap-20 grid grid-cols-2 h-[280px] py-5'>
             <div className='flex flex-col text-3xl font-bold justify-center items-center'
              style={{backgroundImage:`url(${vector1}),url(${vector3}),linear-gradient(125deg,#632EE3 5%, #9F62F2 88%)`,backgroundPosition: "left, right",backgroundRepeat: "no-repeat, no-repeat", 
                    }}>
                In-Progress <span>0</span>
             </div>
             <div className='flex flex-col text-3xl font-bold justify-center items-center'
             style={{backgroundImage:`url(${vector1}),url(${vector3}), linear-gradient(90deg, #54CF68 9%, #00827A 92%)`,backgroundPosition: "left, right",backgroundRepeat: "no-repeat, no-repeat", 
                    }}>
                Resolved <span>0</span>
             </div>
        </div>
    );
};

export default Banner;

// linear-gradient(125.04deg, #632EE3 5.68%, #9F62F2 88.38%)

// linear-gradient(90deg, #54CF68 9.6%, #00827A 92.23%);




