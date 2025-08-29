import React, { useState, useEffect } from 'react'
import Container from '../Container';
import PostCard from '../Post';
import appwriteService from '../../appwrite/config';
import { Search, Filter, Grid, List, BookOpen, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

function AllPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [sortBy, setSortBy] = useState('newest'); // 'newest', 'oldest', 'title'

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const result = await appwriteService.listDocument([]);
                if (result) {
                    setPosts(result.documents);
                } else {
                    setPosts([]);
                }
            } catch (error) {
                console.error('Error fetching posts:', error);
                toast.error('Failed to load posts. Please try again.');
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    // Filter and sort posts
    const filteredAndSortedPosts = posts
        .filter(post => 
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (post.content && post.content.toLowerCase().includes(searchTerm.toLowerCase()))
        )
        .sort((a, b) => {
            switch (sortBy) {
                case 'oldest':
                    return new Date(a.$createdAt) - new Date(b.$createdAt);
                case 'title':
                    return a.title.localeCompare(b.title);
                case 'newest':
                default:
                    return new Date(b.$createdAt) - new Date(a.$createdAt);
            }
        });

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center space-y-4 animate-scaleIn">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-indigo-200 rounded-full animate-spin"></div>
                        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-indigo-600 rounded-full animate-spin border-t-transparent"></div>
                    </div>
                    <div className="text-center">
                        <h2 className="text-xl font-semibold text-gray-700 mb-2">Loading Posts</h2>
                        <p className="text-gray-500">Fetching the latest content for you...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12">
            <Container>
                {/* Header */}
                <div className="text-center mb-12 animate-fadeIn">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">All Posts</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover amazing stories and insights from our community of writers
                    </p>
                </div>

                {/* Search and Filter Bar */}
                <div className="mb-8 animate-slideInUp">
                    <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white rounded-2xl p-6 shadow-modern border border-gray-100">
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search posts..."
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Controls */}
                        <div className="flex items-center space-x-4">
                            {/* Sort */}
                            <div className="flex items-center space-x-2">
                                <Filter className="w-5 h-5 text-gray-400" />
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="oldest">Oldest First</option>
                                    <option value="title">Alphabetical</option>
                                </select>
                            </div>

                            {/* View Mode Toggle */}
                            <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-md transition-all duration-200 ${
                                        viewMode === 'grid' 
                                            ? 'bg-white shadow-sm text-indigo-600' 
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    <Grid className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-md transition-all duration-200 ${
                                        viewMode === 'list' 
                                            ? 'bg-white shadow-sm text-indigo-600' 
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    <List className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Info */}
                <div className="mb-6 text-gray-600">
                    {searchTerm ? (
                        <p>Found {filteredAndSortedPosts.length} posts matching "{searchTerm}"</p>
                    ) : (
                        <p>Showing {filteredAndSortedPosts.length} posts</p>
                    )}
                </div>

                {/* Posts Grid/List */}
                {filteredAndSortedPosts.length > 0 ? (
                    <div className={`
                        ${viewMode === 'grid' 
                            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
                            : 'space-y-6'
                        }
                    `}>
                        {filteredAndSortedPosts.map((post, index) => (
                            <div 
                                key={post.$id} 
                                className="animate-slideInUp"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <PostCard {...post} />
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="text-center py-16 animate-fadeIn">
                        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-modern rounded-3xl shadow-lg mb-8">
                            <BookOpen className="w-12 h-12 text-white" />
                        </div>
                        {searchTerm ? (
                            <>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">No posts found</h3>
                                <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
                                    We couldn't find any posts matching "{searchTerm}". Try adjusting your search terms.
                                </p>
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-200 btn-hover shadow-lg"
                                >
                                    <span>Clear Search</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">No posts available</h3>
                                <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
                                    There are no posts to display at the moment. Check back later for new content!
                                </p>
                            </>
                        )}
                    </div>
                )}
            </Container>
        </div>
    );
}

export default AllPosts;