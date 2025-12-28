
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-primary text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-secondary mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>WorldClass</h3>
                        <p className="text-gray-300">Crafting unforgettable journeys to the world's most breathtaking destinations.</p>
                        <div className="flex space-x-4 mt-4">
                            <a href="#" className="text-gray-300 hover:text-secondary"><Facebook /></a>
                            <a href="#" className="text-gray-300 hover:text-secondary"><Twitter /></a>
                            <a href="#" className="text-gray-300 hover:text-secondary"><Instagram /></a>
                            <a href="#" className="text-gray-300 hover:text-secondary"><Linkedin /></a>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link to="/destinations" className="hover:text-secondary transition-colors">Destinations</Link></li>
                            <li><Link to="/blog" className="hover:text-secondary transition-colors">Blog</Link></li>
                            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li>123 Travel Lane, Adventure City, World</li>
                            <li>+1 (234) 567-890</li>
                            <li>contact@worldclass.travel</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
                        <p className="text-gray-300 mb-2">Subscribe for travel tips and special offers.</p>
                        <form className="flex">
                            <input type="email" placeholder="Your Email" className="w-full px-3 py-2 text-gray-800 rounded-l-md focus:outline-none" />
                            <button type="submit" className="bg-secondary text-primary px-4 py-2 rounded-r-md hover:bg-secondary-dark font-bold">Go</button>
                        </form>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-blue-800 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} WorldClass Travel Agency. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
