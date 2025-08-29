import React, { useState } from 'react'
import appwriteService from '../appwrite/config'
import { Link } from 'react-router-dom'
import { Calendar, Eye, Heart, MessageCircle, Share2 } from 'lucide-react'
import toast from 'react-hot-toast'

function PostCard({ $id, title, featuredImage, $createdAt, content }) {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    const formatDate = (dateString) => {
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } catch (error) {
            return 'Recent';
        }
    };

    const getExcerpt = (content, maxLength = 100) => {
        if (!content) return 'Click to read more...';
        const textContent = content.replace(/<[^>]+>/g, '');
        return textContent.length > maxLength 
            ? textContent.substring(0, maxLength) + '...' 
            : textContent;
    };

    const handleShare = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        try {
            if (navigator.share) {
                await navigator.share({
                    title: title,
                    text: getExcerpt(content, 50),
                    url: `${window.location.origin}/post/${$id}`
                });
            } else {
                await navigator.clipboard.writeText(`${window.location.origin}/post/${$id}`);
                toast.success('Link copied to clipboard!');
            }
        } catch (error) {
            console.error('Share failed:', error);
            toast.error('Failed to share post');
        }
    };

    const handleImageError = () => {
        setImageError(true);
        console.error('Failed to load image for post:', title);
    };

    return (
        <div className="group relative">
            <Link to={`/post/${$id}`} className="block">
                <article className="bg-white rounded-2xl shadow-modern hover:shadow-modern-lg transition-all duration-300 overflow-hidden card-hover border border-gray-100">
                    {/* Image Section */}
                    <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                        {!imageError ? (
                            <>
                                {!imageLoaded && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="animate-spin w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
                                    </div>
                                )}
                                <img 
                                    src={appwriteService.getFilePreview(featuredImage)} 
                                    alt={title}
                                    className={`w-full h-full object-contain transition-all duration-300 group-hover:scale-105 ${
                                        imageLoaded ? 'opacity-100' : 'opacity-0'
                                    }`}
                                    onLoad={() => setImageLoaded(true)}
                                    onError={handleImageError}
                                />
                            </>
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-gradient-modern rounded-full flex items-center justify-center mx-auto mb-2">
                                        <Eye className="w-8 h-8 text-white" />
                                    </div>
                                    <p className="text-gray-600 text-sm">Preview not available</p>
                                </div>
                            </div>
                        )}
                        
                        {/* Overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                        {/* Date */}
                        <div className="flex items-center text-gray-500 text-sm mb-3">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span>{formatDate($createdAt)}</span>
                        </div>

                        {/* Title */}
                        <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-200">
                            {title}
                        </h2>

                        {/* Excerpt */}
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                            {getExcerpt(content)}
                        </p>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex items-center space-x-4">
                                <button 
                                    className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors duration-200 group/btn"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        toast.success('❤️ Liked!');
                                    }}
                                >
                                    <Heart className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                    <span className="text-xs">Like</span>
                                </button>
                                
                                <button 
                                    className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 transition-colors duration-200 group/btn"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        toast.info('💬 Comments coming soon!');
                                    }}
                                >
                                    <MessageCircle className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                    <span className="text-xs">Comment</span>
                                </button>
                            </div>

                            <button 
                                onClick={handleShare}
                                className="flex items-center space-x-1 text-gray-500 hover:text-green-500 transition-colors duration-200 group/btn"
                            >
                                <Share2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                <span className="text-xs">Share</span>
                            </button>
                        </div>
                    </div>

                    {/* Read more indicator */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-gray-700 shadow-md">
                            Read More
                        </div>
                    </div>
                </article>
            </Link>
        </div>
    );
}

export default PostCard;