import { books } from "../../data/books";
import BookCard from "../BookCard"

const SimilarBooks = ({ currentBook }) => {

    const similarBooks = books
        .filter(

            item =>

                item.category === currentBook.category &&
                item.id !== currentBook.id

        )
        .slice(0, 4);

    return (

        <section className="mt-28">

            <h2 className="text-4xl font-bold mb-10">

                You May Also Like

            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                {

                    similarBooks.map(book => (

                        <BookCard

                            key={book.id}

                            book={book}

                        />

                    ))

                }

            </div>

        </section>

    );

};

export default SimilarBooks;