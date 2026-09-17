import { PiBookOpenTextLight } from "react-icons/pi";
import { BiCategory } from "react-icons/bi";
import { FiAward } from "react-icons/fi";
import { books } from "../../data/books";

export const Stats = () => {

    const totalBooks = books.length;

    const totalCategories = new Set(
        books.map((book) => book.category)
    ).size;

    const bestSeller = books.filter((book) =>
        book.badge?.includes("Best Seller")
    ).length;

    return (
        <section className="bg-white py-12">

            <div className="container mx-auto px-6 md:px-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* Books */}

                    <div className="bg-[#EEFCFA] rounded-3xl shadow-md p-8 text-center hover:-translate-y-2 transition duration-300">

                        <PiBookOpenTextLight className="mx-auto text-5xl text-[#23a58f] " />

                        <h2 className="mt-4 text-4xl font-bold text-slate-700">
                            {totalBooks}+
                        </h2>

                        <p className="mt-2 text-gray-500 tracking-wide">
                            Books
                        </p>

                    </div>

                    {/* Categories */}

                    <div className="bg-[#EEFCFA] rounded-3xl shadow-md p-8 text-center hover:-translate-y-2 transition duration-300">

                        <BiCategory className="mx-auto text-5xl text-violet-500" />

                        <h2 className="mt-4 text-4xl font-bold text-slate-700">
                            {totalCategories}
                        </h2>

                        <p className="mt-2 text-gray-500 tracking-wide">
                            Categories
                        </p>

                    </div>

                    {/* Best Seller */}

                    <div className="bg-[#EEFCFA] rounded-3xl shadow-md p-8 text-center hover:-translate-y-2 transition duration-300">

                        <FiAward className="mx-auto text-5xl text-blue-600" />

                        <h2 className="mt-4 text-4xl font-bold text-slate-700">
                            {bestSeller}+
                        </h2>

                        <p className="mt-2 text-gray-500 tracking-wide">
                            Best Sellers
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
};