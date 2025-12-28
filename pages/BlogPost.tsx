
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { Calendar, User, Tag } from 'lucide-react';

const BlogPost: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { siteData } = useSiteData();
    const post = siteData.blogPosts.find(p => p.id === id);

    if (!post) {
        return (
            <div className="text-center py-20">
                <h1 className="text-3xl font-bold">Post not found</h1>
                <Link to="/blog" className="text-accent hover:underline mt-4 inline-block">Back to Blog</Link>
            </div>
        );
    }

    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
                <img src={post.imageUrl} alt={post.title} className="w-full h-96 object-cover rounded-lg shadow-lg mb-8" />
                
                <div className="text-center mb-8">
                    <p className="text-accent font-bold">{post.category}</p>
                    <h1 className="text-4xl md:text-5xl font-bold text-primary my-4">{post.title}</h1>
                    <div className="flex justify-center items-center text-gray-500 space-x-4">
                        <span className="flex items-center"><Calendar size={16} className="mr-2" /> {post.date}</span>
                        <span className="flex items-center"><User size={16} className="mr-2" /> {post.author}</span>
                    </div>
                </div>

                <div className="prose lg:prose-xl mx-auto text-gray-700 leading-relaxed">
                    <p>{post.content}</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>

                <div className="mt-12 flex items-center space-x-2">
                    <Tag size={20} className="text-gray-600" />
                    {post.tags.map(tag => (
                        <span key={tag} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPost;
