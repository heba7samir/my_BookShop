import React from 'react'
import { NavLink } from 'react-router-dom';
import { books } from "../../data/books";
import { IoChevronDown } from "react-icons/io5";
export const Hero = () => {
    return (
        <div className="main flex flex-col relative py-2">
        <div className="hero flex flex-row gap-8  bg-[#EEFCFA] overflow-hidden">
            {/* الجزءالشمال الخاص بالكلام */}
            {/* <div className="left_section pt-8 pl-6 flex flex-1 flex-col gap-2 justify-center ">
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
                    

                </div>

            </div> */}
                <div className="left_section pt-8 pl-6 flex flex-1 flex-col justify-center items-end text-right gap-6">
                    {/* العنوان الرئيسي */}
                    <div className="space-y-3 max-w-xl">
                        <h1 className="font-hero text-[3rem] md:text-[3rem] lg:text-[5rem] leading-tight text-right font-bold">
                            <span className="bg-gradient-to-r from-[#0C463C] via-emerald-600 to-teal-500 bg-clip-text text-transparent drop-shadow-sm">
                                بوك أوريا
                            </span>

                            <br />

                            <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                                لعشّاق القراءة
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-600 leading-8">
                            اكتشف عوالم جديدة بين صفحات الكتب، وتصفّح مجموعة مختارة بعناية من الروايات والكتب التي تمنحك تجربة قراءة ملهمة وممتعة.
                        </p>
                    </div>

                    {/* جملة تحفيزية */}
                    <div className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm px-5 py-4 max-w-lg border border-slate-100">
                        <p className="text-slate-700 text-lg">
                            كل كتاب هنا بداية لحكاية جديدة تنتظر أن تكتشفها.
                        </p>
                    </div>

                    {/* الأزرار */}
                    <div className="flex flex-wrap gap-4 pt-2 justify-end">
                        <NavLink
                            to="/shop"
                            className="bg-[#0C463C] hover:bg-[#08352D] text-white px-8 py-3 rounded-2xl text-sm md:text-base font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            تصفح الكتب
                        </NavLink>

                        <NavLink
                            to="/about"
                            className="border border-[#0C463C] text-[#0C463C] hover:bg-[#0C463C] hover:text-white px-8 py-3 rounded-2xl text-sm md:text-base font-semibold transition-all duration-300"
                        >
                            من نحن
                        </NavLink>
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
