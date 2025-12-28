
import React from 'react';
import { useSiteData } from '../context/SiteDataContext';

const Destinations: React.FC = () => {
    const { siteData } = useSiteData();
    const { destinations } = siteData;

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Destinations</h1>
                    <p className="text-xl text-gray-600">Discover the places we love and where we can take you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.map((dest) => (
                        <div key={dest.id} className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                            <div className="relative overflow-hidden">
                                <img src={dest.imageUrl} alt={dest.name} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute top-4 left-4 bg-secondary text-primary px-3 py-1 rounded-full font-bold text-sm">
                                    {dest.country}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-2">{dest.name}</h3>
                                <p className="text-gray-600">{dest.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Destinations;
