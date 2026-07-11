import { useParams } from "react-router-dom";
import { books } from "../data/books";
import BookGallery from "../components/BookDetails/BookGallery";
import BookInfo from "../components/BookDetails/BookInfo";
import SimilarBooks from "../components/BookDetails/SimilarBooks";
const BookDetails = () => {

    const { id } = useParams();

    const book = books.find(
        item => item.id === Number(id)
    );

    if (!book) {
        return (
            <h2 className="text-center py-40 text-3xl">
                Book Not Found
            </h2>
        );
    }

    return (

        <div className="container mx-auto px-5 py-20">

            <div className="flex flex-col lg:flex-row gap-16">

                <BookGallery book={book} />

                <BookInfo book={book} />

            </div>

            <SimilarBooks currentBook={book} />

        </div>

    );

};

export default BookDetails;