
import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import type { SiteData, PageContent, ThemeColors, BlogPost, Destination, Service } from '../types';

type AdminSection = 'theme' | 'home' | 'about' | 'destinations' | 'services' | 'blog';

const AdminDashboard: React.FC = () => {
    const { siteData, setSiteData } = useSiteData();
    const [activeSection, setActiveSection] = useState<AdminSection>('theme');

    const handleThemeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSiteData(prev => ({
            ...prev,
            theme: {
                ...prev.theme,
                colors: {
                    ...prev.theme.colors,
                    [name]: value
                }
            }
        }));
    };

    const handlePageContentChange = (page: 'home' | 'about', e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setSiteData(prev => ({
            ...prev,
            pages: {
                ...prev.pages,
                [page]: {
                    ...prev.pages[page],
                    [name]: value
                }
            }
        }));
    };

    const handleBlogChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const updatedPosts = [...siteData.blogPosts];
        updatedPosts[index] = { ...updatedPosts[index], [name]: value };
        setSiteData(prev => ({ ...prev, blogPosts: updatedPosts }));
    };

    const renderSection = () => {
        switch (activeSection) {
            case 'theme':
                return <ThemeEditor colors={siteData.theme.colors} onChange={handleThemeChange} />;
            case 'home':
                return <PageEditor page="Home" content={siteData.pages.home} onChange={(e) => handlePageContentChange('home', e)} />;
            case 'about':
                return <PageEditor page="About" content={siteData.pages.about} onChange={(e) => handlePageContentChange('about', e)} />;
            case 'blog':
                return <BlogEditor posts={siteData.blogPosts} onChange={handleBlogChange} />;
            // Simplified for brevity. Destination and Service editors would be similar to BlogEditor.
            case 'destinations':
                return <div className="p-4 bg-white rounded shadow">Manage Destinations (UI not implemented for brevity).</div>;
            case 'services':
                 return <div className="p-4 bg-white rounded shadow">Manage Services (UI not implemented for brevity).</div>;
            default:
                return null;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <aside className="w-64 bg-primary text-white p-4">
                <h1 className="text-2xl font-bold mb-8 text-secondary">Admin Panel</h1>
                <nav className="flex flex-col space-y-2">
                    <AdminButton section="theme" activeSection={activeSection} setActiveSection={setActiveSection} label="Theme/Colors" />
                    <AdminButton section="home" activeSection={activeSection} setActiveSection={setActiveSection} label="Home Page" />
                    <AdminButton section="about" activeSection={activeSection} setActiveSection={setActiveSection} label="About Page" />
                    <AdminButton section="destinations" activeSection={activeSection} setActiveSection={setActiveSection} label="Destinations" />
                    <AdminButton section="services" activeSection={activeSection} setActiveSection={setActiveSection} label="Services" />
                    <AdminButton section="blog" activeSection={activeSection} setActiveSection={setActiveSection} label="Blog Posts" />
                </nav>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                <h2 className="text-3xl font-bold mb-6 capitalize">{activeSection} Management</h2>
                {renderSection()}
            </main>
        </div>
    );
};

// --- Helper Components ---

interface AdminButtonProps {
    section: AdminSection;
    activeSection: AdminSection;
    setActiveSection: (section: AdminSection) => void;
    label: string;
}
const AdminButton: React.FC<AdminButtonProps> = ({ section, activeSection, setActiveSection, label }) => (
    <button
        onClick={() => setActiveSection(section)}
        className={`w-full text-left p-3 rounded ${activeSection === section ? 'bg-secondary text-primary' : 'hover:bg-blue-800'}`}
    >
        {label}
    </button>
);


const ThemeEditor: React.FC<{colors: ThemeColors, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({ colors, onChange }) => (
    <div className="p-6 bg-white rounded-lg shadow grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.keys(colors).map(key => (
            <div key={key} className="flex items-center">
                <label className="capitalize w-32">{key}</label>
                <input type="color" name={key} value={colors[key as keyof ThemeColors]} onChange={onChange} className="h-10 w-10 border-none" />
                 <input type="text" name={key} value={colors[key as keyof ThemeColors]} onChange={onChange} className="ml-4 p-2 border rounded" />
            </div>
        ))}
    </div>
);

const PageEditor: React.FC<{page: string, content: PageContent, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void}> = ({ page, content, onChange }) => (
    <div className="p-6 bg-white rounded-lg shadow space-y-4">
        <h3 className="text-xl font-bold">{page} Page Content</h3>
        <InputField label="Title" name="title" value={content.title} onChange={onChange} />
        <InputField label="Subtitle" name="subtitle" value={content.subtitle} onChange={onChange} />
        <TextAreaField label="Content" name="content" value={content.content} onChange={onChange} />
        <InputField label="Image URL" name="imageUrl" value={content.imageUrl} onChange={onChange} />
    </div>
);

const BlogEditor: React.FC<{posts: BlogPost[], onChange: (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void}> = ({ posts, onChange }) => (
     <div className="space-y-6">
        {posts.map((post, index) => (
            <div key={post.id} className="p-6 bg-white rounded-lg shadow">
                 <h3 className="text-xl font-bold mb-4">{post.title}</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField label="Title" name="title" value={post.title} onChange={(e) => onChange(index, e)} />
                    <InputField label="Author" name="author" value={post.author} onChange={(e) => onChange(index, e)} />
                    <InputField label="Date" name="date" value={post.date} onChange={(e) => onChange(index, e)} />
                    <InputField label="Image URL" name="imageUrl" value={post.imageUrl} onChange={(e) => onChange(index, e)} />
                    <TextAreaField label="Content" name="content" value={post.content} onChange={(e) => onChange(index, e)} className="md:col-span-2" />
                 </div>
            </div>
        ))}
     </div>
);

const InputField: React.FC<{label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({ label, name, value, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <input type="text" name={name} value={value} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"/>
    </div>
);

const TextAreaField: React.FC<{label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, className?: string}> = ({ label, name, value, onChange, className }) => (
    <div className={className}>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <textarea name={name} value={value} onChange={onChange} rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"/>
    </div>
);

export default AdminDashboard;
