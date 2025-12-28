
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NavLinks = () => (
    <>
        <NavLink to="/" className={({isActive}) => `py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-secondary text-primary' : 'hover:bg-primary/10'}`}>Home</NavLink>
        <NavLink to="/about" className={({isActive}) => `py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-secondary text-primary' : 'hover:bg-primary/10'}`}>About</NavLink>
        <NavLink to="/destinations" className={({isActive}) => `py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-secondary text-primary' : 'hover:bg-primary/10'}`}>Destinations</NavLink>
        <NavLink to="/services" className={({isActive}) => `py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-secondary text-primary' : 'hover:bg-primary/10'}`}>Services</NavLink>
        <NavLink to="/blog" className={({isActive}) => `py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-secondary text-primary' : 'hover:bg-primary/10'}`}>Blog</NavLink>
        <NavLink to="/contact" className={({isActive}) => `py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-secondary text-primary' : 'hover:bg-primary/10'}`}>Contact</NavLink>
    </>
);


const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-background/80 backdrop-blur-md sticky top-0 z-50 shadow-md">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="text-3xl font-bold text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
                        WorldClass
                    </Link>

                    <nav className="hidden lg:flex items-center space-x-2 font-medium">
                        <NavLinks />
                    </nav>

                    <div className="lg:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-primary">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden absolute top-20 left-0 w-full bg-background shadow-lg z-40">
                    <nav className="flex flex-col items-center space-y-4 py-8 font-medium">
                        <NavLinks />
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
