
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Contact Us</h1>
                    <p className="text-xl text-gray-600">We'd love to hear from you. Reach out with any questions or to start planning your trip.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                                <input type="text" id="subject" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea id="message" rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"></textarea>
                            </div>
                            <div>
                                <button type="submit" className="bg-accent text-white font-bold py-3 px-6 rounded-md hover:bg-accent-dark transition-colors">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-lg shadow-lg">
                            <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                            <div className="space-y-4 text-gray-700">
                                <p className="flex items-start"><MapPin className="text-accent w-6 h-6 mr-3 mt-1 flex-shrink-0"/> <span>123 Travel Lane, Adventure City, World</span></p>
                                <p className="flex items-center"><Phone className="text-accent w-6 h-6 mr-3"/> <span>+1 (234) 567-890</span></p>
                                <p className="flex items-center"><Mail className="text-accent w-6 h-6 mr-3"/> <span>contact@worldclass.travel</span></p>
                            </div>
                        </div>
                         <div className="bg-white p-8 rounded-lg shadow-lg">
                            <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
                            <div className="space-y-2 text-gray-700">
                                <p><strong>Monday - Friday:</strong> 9am - 6pm</p>
                                <p><strong>Saturday:</strong> 10am - 4pm</p>
                                <p><strong>Sunday:</strong> Closed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
