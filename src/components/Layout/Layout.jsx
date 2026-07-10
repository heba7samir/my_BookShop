import { Outlet } from "react-router-dom";
import { useState } from "react";
import {Header} from "../header/Header"
import { Footer } from "../footer/Footer";

export default function Layout() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="flex flex-col min-h-screen">
            <Header isOpen={isOpen} setIsOpen={setIsOpen} />
            {/* Content (push down because header is fixed) */}
            <main className="pt-[72px] flex-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}