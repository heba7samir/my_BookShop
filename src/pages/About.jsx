import React from "react";

export const About = () => {
    return (
        <div className="bg-[#EEFCFA] min-h-screen py-20 px-6">
            <div className="max-w-5xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-[#0C463C] mb-6">
                    About Bookoria
                </h1>

                <p className="text-lg text-gray-700 leading-8 mb-10">
                    Welcome to <span className="font-semibold text-[#0C463C]">Bookoria</span>, your
                    cozy destination for discovering books that inspire, entertain, and
                    expand your imagination.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    <div className="bg-white rounded-2xl shadow-md p-6 transition-all duration-300 hover:-translate-y-2">
                        <h3 className="text-xl font-semibold text-[#0C463C] mb-3">
                            Our Mission
                        </h3>
                        <p className="text-gray-600 leading-7">
                            To make reading more accessible and enjoyable for everyone by
                            offering a carefully selected collection of books.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-6 transition-all duration-300 hover:-translate-y-2">
                        <h3 className="text-xl font-semibold text-[#0C463C] mb-3">
                            Our Collection
                        </h3>
                        <p className="text-gray-600 leading-7">
                            From fantasy and romance to self-development and classics, we
                            bring together books for every reader's taste.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-6 transition-all duration-300 hover:-translate-y-2">
                        <h3 className="text-xl font-semibold text-[#0C463C] mb-3">
                            Our Promise
                        </h3>
                        <p className="text-gray-600 leading-7">
                            We strive to provide a smooth shopping experience and help you
                            find the next book that truly resonates with you.
                        </p>
                    </div>
                </div>

                <div className="mt-16 bg-white rounded-3xl shadow-lg p-8 md:p-12 text-left">
                    <h2 className="text-3xl font-bold text-[#0C463C] mb-6 text-center">
                        Why Choose Bookoria?
                    </h2>

                    <ul className="space-y-4 text-gray-700 leading-7">
                        <li>✔ Carefully curated book categories to suit all interests.</li>
                        <li>✔ A modern and user-friendly shopping experience.</li>
                        <li>✔ A passion for spreading the joy of reading.</li>
                        <li>✔ A growing community of book lovers and learners.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};