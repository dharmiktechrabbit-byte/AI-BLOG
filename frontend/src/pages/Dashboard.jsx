import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../services/api';
import { 
  FileText, 
  Eye, 
  EyeOff, 
  TrendingUp, 
  PlusCircle,
  Calendar,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    unpublished: 0,
    draft: 0
  });
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await blogAPI.getAllBlogs();
      const blogs = response.blogs || [];
      
      setStats({
        total: blogs.length,
        published: blogs.filter(b => b.status === 'published').length,
        unpublished: blogs.filter(b => b.status === 'unpublished').length,
        draft: blogs.filter(b => b.status === 'draft').length
      });

      // Get 5 most recent blogs
      const sorted = [...blogs].sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
      setRecentBlogs(sorted.slice(0, 5));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data');
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const statCards = [
    {
      title: 'Total Blogs',
      value: stats.total,
      icon: FileText,
      color: 'bg-blue-500',
      lightBg: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Published',
      value: stats.published,
      icon: Eye,
      color: 'bg-green-500',
      lightBg: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Unpublished',
      value: stats.unpublished + stats.draft,
      icon: EyeOff,
      color: 'bg-yellow-500',
      lightBg: 'bg-yellow-50',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Engagement',
      value: stats.published > 0 ? '+' + (stats.published * 15) + '%' : '0%',
      icon: TrendingUp,
      color: 'bg-purple-500',
      lightBg: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto animate-fade-in">
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-dark-300 border-t-dark-900 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-dark-600 font-medium">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-display font-bold text-dark-900 mb-2">
            Dashboard
          </h1>
          <p className="text-dark-600">
            Overview of your blog content and performance
          </p>
        </div>
        <Link
          to="/admin/create-blog"
          className="btn btn-primary flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          Create New Blog
        </Link>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-red-800">{error}</p>
            <button
              onClick={loadDashboardData}
              className="text-sm text-red-600 hover:text-red-800 font-medium mt-2"
            >
              Try again
            </button>
          </div>
          <button
            onClick={() => setError('')}
            className="text-red-600 hover:text-red-800"
          >
            ×
          </button>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={stat.title}
            className="card p-6 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.lightBg} p-3 rounded-xl`}>
                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
            </div>
            <div>
              <p className="text-dark-600 text-sm font-medium mb-1">
                {stat.title}
              </p>
              <p className="text-3xl font-display font-bold text-dark-900">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Blogs */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-display font-bold text-dark-900">
            Recent Blogs
          </h2>
          <Link
            to="/admin/manage-blogs"
            className="text-dark-600 hover:text-dark-900 flex items-center gap-2 font-medium transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {recentBlogs.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-dark-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-dark-800 mb-2">
              No blogs yet
            </h3>
            <p className="text-dark-600 mb-6">
              Get started by creating your first blog post
            </p>
            <Link
              to="/admin/create-blog"
              className="btn btn-primary inline-flex items-center gap-2"
            >
              <PlusCircle className="w-5 h-5" />
              Create Your First Blog
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {recentBlogs.map((blog) => (
              <Link
                key={blog._id}
                to={`/admin/manage-blogs`}
                className="block p-4 border border-dark-100 rounded-lg hover:border-dark-300 hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-dark-900 mb-1 group-hover:text-dark-700 transition-colors truncate">
                      {blog.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-dark-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(blog.createdAt)}
                      </span>
                      <span className={`badge ${
                        blog.status === 'published' 
                          ? 'badge-success' 
                          : blog.status === 'draft'
                          ? 'badge-secondary'
                          : 'badge-warning'
                      }`}>
                        {blog.status}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-dark-400 group-hover:text-dark-900 group-hover:translate-x-1 transition-all flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 bg-gradient-to-br from-dark-900 to-dark-800 text-white">
          <h3 className="text-xl font-display font-bold mb-2">
            AI-Powered Writing
          </h3>
          <p className="text-dark-300 mb-4">
            Generate high-quality blog content with AI assistance
          </p>
          <Link
            to="/admin/create-blog"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-dark-900 rounded-lg font-semibold hover:bg-dark-50 transition-colors"
          >
            Start Writing
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="card p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <h3 className="text-xl font-display font-bold mb-2">
            Manage Content
          </h3>
          <p className="text-blue-100 mb-4">
            Edit, publish, and organize your blog posts
          </p>
          <Link
            to="/admin/manage-blogs"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Manage Blogs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;