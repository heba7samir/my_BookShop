import React from 'react'
import { books } from "../../data/books";
import { Link } from "react-router-dom";
import { TbFingerprint } from "react-icons/tb";
import {
    FaHatWizard,
    FaHeart,
    FaSkull,
    FaLandmark,
} from "react-icons/fa";
import { LuDrama } from "react-icons/lu";

import {
    BiBrain,
    BiBookOpen,
} from "react-icons/bi";
import { FaHeadSideVirus } from "react-icons/fa";

import {
    MdOutlineTravelExplore,
} from "react-icons/md";

import {
    GiCrossedSwords,
} from "react-icons/gi";

import { FiArrowRight } from "react-icons/fi";
const categoryData = {
    Fantasy: {
        icon: <FaHatWizard className=' text-violet-500'/>,
        color: "bg-violet-100",
        // color: "bg-[#DEEAF7]"
       
    },

    Romance: {
        icon: <FaHeart className='text-pink-600'/>,
        color: "bg-pink-100",
    },
    Drama: {
        icon: <LuDrama className='text-rose-700'/>,
        color: "bg-purple-100",
    },
    "Self Development": {
        icon: <FaHeadSideVirus className='text-emerald-700'/>,
        color: "bg-emerald-100",
    },
    Crime: {
        icon: <TbFingerprint className='text-blue-400'/>,
        // color: "bg-[#E8D4C5]",
        color: "bg-blue-100",
    },

    Mystery: {
        icon: <MdOutlineTravelExplore className='text-blue-700'/>,
        color: "bg-blue-100",
        // color: "bg-green-100",
    },

    Horror: {
        icon: <FaSkull className='text-red-700'/>,
        color: "bg-red-100",
    },

    Thriller: {
        icon: <GiCrossedSwords className='text-orange-700'/>,
        color: "bg-orange-100",
    },

    Classic: {
        icon: <BiBookOpen className='text-yellow-700'/>,
        color: "bg-yellow-100",
    },

    Psychological: {
        icon: <BiBrain className='text-green-700'/>,
       
        color: "bg-green-100"
    },

    Historical: {
        icon: <FaLandmark className='text-amber-700'/>,
        color: "bg-amber-100",
    },
};
const categories = [...new Set(books.map(book => book.category))];
export const Categories = () => {
    return (
        <section className="px-6 py-20 bg-[#EEFCFA]">
            <div className="mb-10 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
                         Categories
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-slate-900">
                          Our Categories Books
                        </h2>
                        <p className="mt-2 text-slate-600">
                        Browse books by category and find the stories that match your interests.
                        </p>
                      </div>
            
                      <Link
                        to="/shop"
                        className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
                      >
                        View All
                      </Link>
                    </div>
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {categories.map((category) => (

                    <Link
                        to={`/category/${category}`}
                        key={category}
                        className="group"
                    >

                        <div
                            className={`${categoryData[category]?.color}
rounded-3xl
p-8
transition-all
duration-500
hover:-translate-y-3
hover:shadow-xl`}
                        >

                            <div className="flex justify-between items-start">

                                <div
                                    className="text-5xl 
transition
duration-500
group-hover:scale-125"
                                >

                                    {categoryData[category]?.icon}

                                </div>

                                <FiArrowRight
                                    className="
text-2xl
opacity-0
translate-x-2
transition-all
duration-500
group-hover:opacity-100
group-hover:translate-x-0"
                                />

                            </div>

                            <h3 className="mt-8 text-2xl font-bold text-slate-600">

                                {category}

                            </h3>

                            <p className="mt-2 text-gray-500">

                                {

                                    books.filter(

                                        book => book.category === category

                                    ).length

                                }

                                Books

                            </p>

                        </div>

                    </Link>

                ))}
            </div>
            </section>
    )
};
