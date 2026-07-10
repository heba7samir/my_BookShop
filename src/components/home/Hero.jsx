import React from 'react'
import { NavLink } from 'react-router-dom';
import { books } from "../../data/books";
import { IoChevronDown } from "react-icons/io5";
export const Hero = () => {
    return (
        <div className="main flex flex-col relative py-2">
        <div className="hero flex flex-row gap-8  bg-[#EEFCFA] overflow-hidden">
            {/* الجزءالشمال الخاص بالكلام */}
            <div className="left_section pt-8 pl-6 flex flex-1 flex-col gap-4 justify-center">
                <div className="text flex flex-col gap-6">
                    <div className="text_one flex flex-col">
                        <p className='text-slate-800 font-bold text-xl lg:text-4xl'>Discover Yours.</p>
                            <p className='text-gray-500 font-simebold text-lg lg:text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere, voluptates? </p>
                    </div>
                    <div className="text_one flex flex-col">
                        <p className='text-slate-800 font-bold text-xl lg:text-4xl'>Every book opens a new world.</p>
                            <p className='text-gray-500 font-simebold text-lg lg:text-xl'> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat ipsa molestias quos.</p>
                    </div>
                </div>
             
                <div className="button flex flex-row gap-4 pt-8">
                    <NavLink to={"/shop"}
                        className={`bg-[#0E233D] px-6 py-3 md:px-12 md:py-4 rounded-2xl text-white uppercase  border-2 border-[#91969c] hover:bg-[#133053] `}>
                        Shop Now
                    </NavLink>
                    {/* <NavLink to={"/bookshop"}
                        className={`bg-[#0E233D] px-6 py-3 md:px-12 md:py-4  rounded-2xl text-white uppercase border-2 border-[#91969c] hover:bg-[#133053]`}>
                        browse books
                    </NavLink> */}

                </div>

            </div>
            {/* الجزء اليمين الخاص بالصور */}
            <div className="right_section  top-[-40px] hidden lg:block flex-1 relative">
                <div className="relative h-[600px] ">
                    <img
                        src={books[6].image}
                        className="absolute top-20 right-60 w-52 rounded-2xl
                     shadow-2xl rotate-[-8deg] transition-all duration-300 hover:scale-110"/>
                    <img
                        src={books[5].image}
                        className="absolute top-24 right-16 w-52 rounded-2xl
                     shadow-2xl rotate-[10deg] transition-all duration-300 hover:scale-110"/>
                    <img
                        src={books[3].image}
                        className="absolute top-60 right-80 w-52 rounded-2xl
                     shadow-2xl rotate-[-8deg] transition-all duration-300 hover:scale-110"/>
                    <img
                        src={books[4].image}
                        className="absolute bottom-0 right-24 w-52 rounded-2xl
                     shadow-2xl rotate-[10deg] transition-all duration-300 hover:scale-110"/>

                    
                </div>
            </div>
        </div>
            <div className="arrows hidden lg:flex flex-col gap-2">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                    <IoChevronDown className="text-4xl text-[#2C241D] animate-bounce cursor-pointer" />
                </div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                    <IoChevronDown className="text-4xl text-[#2C241D] animate-bounce cursor-pointer" />
                </div>
     </div>
        </div>
    )
};
