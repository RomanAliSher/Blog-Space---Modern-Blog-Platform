import React, { useEffect, useState } from 'react';
import appwriteService from '../../appwrite/config';
import Container from '../Container';
import { useSelector } from 'react-redux';
import Post from '../Post';
import { Link } from 'react-router-dom';
import { BookOpen, PenTool, Users, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    if (authStatus) {
      setLoading(true);
      appwriteService.listDocument()
        .then((posts) => {
          if (posts) {
            setPosts(posts.documents);
          }
        })
        .catch((error) => {
          console.error('Error fetching posts:', error);
          toast.error('Failed to load posts. Please try again.');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [authStatus]);

  // Guest view - not authenticated
  if (!authStatus) {
    return (
      <div className="min-h-screen">
        {/* Hero Section */}
        <div className="relative overflow-hidden py-20 lg:py-32">
          <Container>
            <div className="text-center animate-fadeIn">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Share Your{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Stories
                </span>
                <br />
                With The World
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                Join our community of passionate writers and readers. Create, discover, and share amazing content that matters.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/signup"
                  className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-200 btn-hover shadow-lg"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center space-x-2 px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-xl border border-gray-300 transition-all duration-200 btn-hover"
                >
                  <span>Sign In</span>
                </Link>
              </div>
            </div>
          </Container>
        </div>

        {/* Features Section */}
        <div className="py-20 bg-white/50">
          <Container>
            <div className="text-center mb-16 animate-slideInUp">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose BlogSpace?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Everything you need to create and share compelling content
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: PenTool,
                  title: "Rich Text Editor",
                  description: "Write with our powerful editor that supports formatting, media, and more."
                },
                {
                  icon: Users,
                  title: "Community Driven",
                  description: "Connect with like-minded writers and readers from around the world."
                },
                {
                  icon: TrendingUp,
                  title: "Analytics & Insights",
                  description: "Track your content performance and understand your audience better."
                }
              ].map((feature, index) => (
                <div 
                  key={feature.title}
                  className="text-center p-8 rounded-2xl glass card-hover animate-slideInUp"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-modern rounded-2xl shadow-lg mb-6">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </div>
      </div>
    );
  }

  // Loading state for authenticated users
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4 animate-scaleIn">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-indigo-200 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-12 h-12 border-4 border-indigo-600 rounded-full animate-spin border-t-transparent"></div>
          </div>
          <p className="text-gray-600">Loading your posts...</p>
        </div>
      </div>
    );
  }

  // Empty state for authenticated users
  if (authStatus && posts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Container>
          <div className="text-center animate-fadeIn">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-modern rounded-3xl shadow-lg mb-8">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">No Posts Yet</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
              Be the first to share your story! Create your first post and start building your audience.
            </p>
            <Link
              to="/add-post"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-200 btn-hover shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>Create First Post</span>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  // Posts grid for authenticated users
  return (
    <div className="min-h-screen py-12">
      <Container>
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Latest Posts</h1>
          <p className="text-xl text-gray-600">Discover amazing stories from our community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {posts.map((post, index) => (
            <div 
              key={post.$id} 
              className="animate-slideInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Post {...post} />
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <Link
            to="/add-post"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-200 btn-hover shadow-lg"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Post</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default Home;
