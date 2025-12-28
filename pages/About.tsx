
import React from 'react';
import { useSiteData } from '../context/SiteDataContext';

const About: React.FC = () => {
    const { siteData } = useSiteData();
    const { about } = siteData.pages;

    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{about.title}</h1>
                    <p className="text-xl text-gray-600">{about.subtitle}</p>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2">
                        <img 
                            src={about.imageUrl} 
                            alt="About WorldClass Travel" 
                            className="rounded-lg shadow-2xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="lg:w-1/2">
                        <div className="prose lg:prose-xl max-w-none text-gray-700 leading-relaxed">
                            {about.content.split('\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-8">Why Choose Us?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-6 bg-gray-50 rounded-lg shadow-md">
                            <h3 className="text-2xl font-bold text-accent mb-2">Expert Knowledge</h3>
                            <p>Our team consists of seasoned travel experts who have explored the globe.</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-lg shadow-md">
                            <h3 className="text-2xl font-bold text-accent mb-2">Personalized Service</h3>
                            <p>We create tailor-made itineraries that perfectly match your travel dreams.</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-lg shadow-md">
                            <h3 className="text-2xl font-bold text-accent mb-2">24/7 Support</h3>
                            <p>We're with you every step of the way, providing support whenever you need it.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
