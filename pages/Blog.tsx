
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { Search, Tag, Calendar } from 'lucide-react';

const Blog: React.FC = () => {
    const { siteData } = useSiteData();
    const { blogPosts } = siteData;

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const categories = useMemo(() => [...new Set(blogPosts.map(p => p.category))], [blogPosts]);

    const filteredPosts = useMemo(() => {
        return blogPosts
            .filter(post => 
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                post.content.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .filter(post => selectedCategory ? post.category === selectedCategory : true);
    }, [blogPosts, searchTerm, selectedCategory]);

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Travel Blog</h1>
                    <p className="text-xl text-gray-600">Insights, stories, and tips from our travel experts.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Blog Posts */}
                    <div className="lg:w-2/3">
                        <div className="space-y-12">
                            {filteredPosts.map(post => (
                                <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden group">
                                    <img src={post.imageUrl} alt={post.title} className="w-full h-72 object-cover group-hover:opacity-90 transition-opacity" />
                                    <div className="p-8">
                                        <div className="flex items-center text-sm text-gray-500 mb-4">
                                            <Calendar size={16} className="mr-2"/> <span>{post.date}</span>
                                            <span className="mx-2">|</span>
                                            <span>by {post.author}</span>
                                        </div>
                                        <h2 className="text-3xl font-bold mb-4 group-hover:text-accent transition-colors">
                                            <Link to={`/blog/${post.id}`}>{post.title}</Link>
                                        </h2>
                                        <p className="text-gray-600 mb-6">{post.content.substring(0, 150)}...</p>
                                        <Link to={`/blog/${post.id}`} className="font-bold text-accent hover:underline">Read More</Link>
                                    </div>
                                </div>
                            ))}
                             {filteredPosts.length === 0 && <p className="text-center text-gray-500 text-lg">No posts found.</p>}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:w-1/3">
                        <div className="sticky top-24 space-y-8">
                            {/* Search */}
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <h3 className="text-xl font-bold mb-4">Search</h3>
                                <div className="relative">
                                    <input 
                                        type="text"
                                        placeholder="Search posts..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 border rounded-md"
                                    />
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
                                </div>
                            </div>

                            {/* Categories */}
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <h3 className="text-xl font-bold mb-4">Categories</h3>
                                <ul className="space-y-2">
                                    <li>
                                        <button onClick={() => setSelectedCategory(null)} className={`w-full text-left ${!selectedCategory ? 'text-accent font-bold' : 'text-gray-700 hover:text-accent'}`}>
                                            All Categories
                                        </button>
                                    </li>
                                    {categories.map(cat => (
                                        <li key={cat}>
                                            <button onClick={() => setSelectedCategory(cat)} className={`w-full text-left ${selectedCategory === cat ? 'text-accent font-bold' : 'text-gray-700 hover:text-accent'}`}>
                                                {cat}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Blog;
