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
       <section className="bg-[#EEFCFA] px-4 py-16 sm:px-6 sm:py-20">
    <div className="mb-8 flex items-center justify-between sm:mb-10">
        <div>
            <div className="flex items-center gap-2">
                <span className="h-1 w-6 rounded-full bg-emerald-500"></span>

                <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600 sm:text-sm">
                    Categories
                </p>
            </div>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                Our Categories Books
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                Browse books by category and find the stories that match your interests.
            </p>
        </div>
    </div>

    <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">

        {categories.map((category) => (
            <Link
                to={`/category/${category}`}
                key={category}
                className="group"
            >
                <div
                    className={`
                        ${categoryData[category]?.color}
                        rounded-2xl
                        p-4
                        transition-all
                        duration-500
                        hover:-translate-y-3
                        hover:shadow-xl
                        sm:rounded-3xl
                        sm:p-6
                        lg:p-8
                    `}
                >

                    {/* Top */}
                    <div className="flex items-start justify-between">

                        <div
                            className="
                                text-3xl
                                transition
                                duration-500
                                group-hover:scale-125
                                sm:text-4xl
                                lg:text-5xl
                            "
                        >
                            {categoryData[category]?.icon}
                        </div>

                        <FiArrowRight
                            className="
                                text-lg
                                text-slate-500
                                opacity-70
                                transition-all
                                duration-500
                                group-hover:translate-x-1
                                group-hover:opacity-100
                                sm:text-2xl
                            "
                        />

                    </div>

                    {/* Category Name */}
                    <h3
                        className="
                            mt-5
                            text-lg
                            font-bold
                            leading-tight
                            text-slate-700
                            sm:mt-7
                            sm:text-xl
                            lg:mt-8
                            lg:text-2xl
                        "
                    >
                        {category}
                    </h3>

                    {/* Number of Books */}
                    <p
                        className="
                            mt-2
                            text-xs
                            text-slate-500
                            sm:text-sm
                        "
                    >
                        {
                            books.filter(
                                (book) => book.category === category
                            ).length
                        }{" "}
                        Books
                    </p>

                </div>
            </Link>
        ))}
    </div>
</section>
    )
};
