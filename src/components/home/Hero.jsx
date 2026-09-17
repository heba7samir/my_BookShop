
import { NavLink } from 'react-router-dom';
import { books } from "../../data/books";
import { IoChevronDown } from "react-icons/io5";
export const Hero = () => {
    return (
        <div className="main flex flex-col relative py-2">
          <div className="hero flex flex-row gap-8 bg-[#EEFCFA] overflow-hidden ">
            {/* الجزءالشمال الخاص بالكلام */}
       
             
<div className="left_section pt-8 pb-8 md:pl-6 px-6 flex flex-1 flex-col justify-center items-end text-right gap-6 ">

    {/* العنوان الرئيسي */}
    <div className="space-y-3 max-w-xl relative">

        {/* لمسة صغيرة فوق العنوان */}
        <div className="flex items-center justify-end gap-3 text-sm font-semibold text-[#0C463C]">
            <span className="h-px w-10 bg-[#0C463C]/40"></span>
            <span>رحلتك تبدأ من هنا</span>
        </div>

        <h1 className="font-hero text-[3rem] md:text-[3rem] lg:text-[5rem] leading-[1.15] text-right font-bold">

            <span className="bg-gradient-to-r from-[#0C463C] via-emerald-600 to-teal-500 bg-clip-text text-transparent drop-shadow-sm">
                بوك أوريا
            </span>

            <br />

            <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-400 bg-clip-text text-transparent">
                لعشّاق القراءة
            </span>

        </h1>

        {/* خط زخرفي */}
        <div className="flex justify-end pt-1">
            <span className="h-1 w-20 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500"></span>
        </div>

        <p className="text-lg md:text-xl text-slate-600 leading-8">
            اكتشف عوالم جديدة بين صفحات الكتب، وتصفّح مجموعة مختارة بعناية من الروايات والكتب التي تمنحك تجربة قراءة ملهمة وممتعة.
        </p>
    </div>


    {/* الجملة التحفيزية */}
    <div className="relative rounded-2xl bg-white/70 backdrop-blur-md shadow-[0_8px_30px_rgba(12,70,60,0.08)] px-5 py-4 max-w-lg border border-white/80">

        {/* علامة اقتباس */}
        <span className="absolute -top-4 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#0C463C] text-white text-lg shadow-md">
            “
        </span>

        <p className="text-slate-700 text-lg leading-8 p-2 font-medium">
            كل كتاب هنا بداية لحكاية جديدة تنتظر أن تكتشفها.
        </p>

    </div>


    {/* الأزرار */}
    <div className="flex flex-wrap gap-4 pt-2 justify-end">

        <NavLink
            to="/shop"
            className="group bg-[#0C463C] hover:bg-[#08352D] text-white px-8 py-3 rounded-2xl text-sm md:text-base font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
        >
            <span className="flex items-center gap-2">
                تصفح الكتب
                <span className="transition-transform duration-300 group-hover:-translate-x-1">
                    ←
                </span>
            </span>
        </NavLink>

        <NavLink
            to="/about"
            className="group border border-[#0C463C]/40 text-[#0C463C] hover:bg-[#0C463C] hover:text-white px-8 py-3 rounded-2xl text-sm md:text-base font-semibold transition-all duration-300"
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
                        className="absolute top-60 right-72 w-52 rounded-2xl
                     shadow-2xl rotate-[-8deg] transition-all duration-300 hover:scale-110"/>
                    <img
                        src={books[4].image}
                        className="absolute bottom-0 right-24 w-52 rounded-2xl
                     shadow-2xl rotate-[10deg] transition-all duration-300 hover:scale-110"/>

                    
                </div>
            </div>
          </div>
      
<div className="arrows hidden lg:flex absolute bottom-0 left-1/2 -translate-x-1/2 flex-col items-center">
    <IoChevronDown
        className="text-3xl text-[#0C463C] animate-[bounce_1.8s_ease-in-out_infinite] cursor-pointer"
    />

    <IoChevronDown
        className="text-3xl text-[#0C463C]/40 -mt-4 animate-[bounce_1.8s_ease-in-out_infinite] cursor-pointer"
    />
</div>


        </div>
    )
};
