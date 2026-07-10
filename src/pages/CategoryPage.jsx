import React from "react";
import { useParams } from "react-router-dom";
import { books } from "../data/books";
import BookCard from "../components/BookCard";

export const CategoryPage = () => {

    const { categoryName } = useParams();

    const filteredBooks = books.filter(
        (book) => book.category === categoryName
    );

    return (
        <div className="container mx-auto py-20">

            <h1 className="text-4xl font-bold mb-10">
                {categoryName}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {filteredBooks.map((book) => (
                    <BookCard
                        key={book.id}
                        book={book}
                    />
                ))}

            </div>

        </div>
    );
}