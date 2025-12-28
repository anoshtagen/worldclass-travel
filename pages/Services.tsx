
import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { Plane, Hotel, Map, Shield } from 'lucide-react';

const iconMap = {
    Plane: Plane,
    Hotel: Hotel,
    Map: Map,
    Shield: Shield
};


const Services: React.FC = () => {
    const { siteData } = useSiteData();
    const { services } = siteData;

    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Services</h1>
                    <p className="text-xl text-gray-600">Everything you need for a perfect trip, all in one place.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {services.map((service) => {
                        const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Map;
                        return (
                            <div key={service.id} className="flex items-start p-6 bg-gray-50 rounded-lg shadow-md hover:bg-white transition-colors">
                                <div className="flex-shrink-0 mr-6">
                                    <div className="p-4 bg-secondary rounded-full">
                                        <IconComponent className="text-primary" size={32} />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                                    <p className="text-gray-700">{service.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Services;
