import BookCard from "../components/BookCard";
import BestSeller from "../components/home/BestSeller";
import { Categories } from "../components/home/Categories";
import { Hero } from "../components/home/Hero";
import { Stats } from "../components/home/Stats";
import {books} from "../data/books";

export const Home = () => {
    return (
        <>
  
            <Hero />
            <Stats/>
            <Categories />
            <BestSeller/>
        </>
    );
};


