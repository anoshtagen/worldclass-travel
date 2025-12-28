
import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { ArrowRight, Plane, Hotel, Map } from 'lucide-react';

const Home: React.FC = () => {
    const { siteData } = useSiteData();
    const { home } = siteData.pages;
    const featuredDestinations = siteData.destinations.slice(0, 3);
    const featuredServices = siteData.services.slice(0, 3);

    return (
        <div>
            {/* Hero Section */}
            <section
                className="relative h-[70vh] md:h-[90vh] bg-cover bg-center text-white flex items-center"
                style={{ backgroundImage: `url(${home.imageUrl})` }}
            >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{home.title}</h1>
                    <p className="text-lg md:text-2xl max-w-3xl mx-auto mb-8">{home.subtitle}</p>
                    <Link to="/destinations" className="bg-secondary text-primary font-bold py-3 px-8 rounded-full text-lg hover:bg-secondary-dark transition-transform hover:scale-105 inline-flex items-center">
                        Explore Now <ArrowRight className="ml-2" />
                    </Link>
                </div>
            </section>

            {/* Featured Destinations */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Destinations</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredDestinations.map((dest) => (
                            <div key={dest.id} className="group rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                <img src={dest.imageUrl} alt={dest.name} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="p-6 bg-white">
                                    <h3 className="text-2xl font-bold mb-2">{dest.name}</h3>
                                    <p className="text-gray-600 mb-4">{dest.description}</p>
                                    <Link to="/destinations" className="font-bold text-accent hover:underline">Learn More</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-20">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {featuredServices.map(service => {
                           let IconComponent;
                           if (service.icon === 'Plane') IconComponent = Plane;
                           else if (service.icon === 'Hotel') IconComponent = Hotel;
                           else IconComponent = Map;

                           return (
                             <div key={service.id} className="p-8 border rounded-lg shadow-sm hover:shadow-xl transition-shadow">
                                <div className="inline-block p-4 bg-secondary rounded-full mb-4">
                                    <IconComponent className="text-primary" size={32} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                                <p className="text-gray-600">{service.description}</p>
                            </div>
                           )
                        })}
                    </div>
                 </div>
            </section>

             {/* CTA Section */}
            <section className="py-20 bg-primary text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for Your Next Adventure?</h2>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">Let us craft the perfect journey for you. Get in touch with our travel experts today!</p>
                    <Link to="/contact" className="bg-white text-primary font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-colors">
                        Contact Us
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
