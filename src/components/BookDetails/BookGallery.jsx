import React from "react";

const BookGallery = ({ book }) => {

    return (

        <div className="lg:sticky top-28">

            <img

                src={book.image}

                alt={book.title}

                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"

            />

        </div>

    );

};

export default BookGallery;