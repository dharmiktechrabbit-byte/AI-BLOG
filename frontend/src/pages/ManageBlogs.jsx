import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../services/api';
import {
  FileText,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Calendar,
  Search,
  Filter,
  PlusCircle,
  AlertCircle
} from 'lucide-react';

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBlogs();
  }, []);

  useEffect(() => {
    filterBlogs();
  }, [blogs, searchQuery, filterStatus]);

  const loadBlogs = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await blogAPI.getAllBlogs();
      setBlogs(response.blogs || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load blogs');
      console.error('Error loading blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterBlogs = () => {
    let filtered = [...blogs];

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(blog => blog.status === filterStatus);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setFilteredBlogs(filtered);
  };

  const handleTogglePublish = async (id, currentStatus) => {
    try {
      if (currentStatus === 'published') {
        await blogAPI.unpublishBlog(id);
      } else {
        await blogAPI.publishBlog(id);
      }
      await loadBlogs();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update blog status');
    }
  };

  const handleDelete = async (id) => {
    try {
      await blogAPI.deleteBlog(id);
      setDeleteConfirm(null);
      await loadBlogs();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete blog');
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

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto animate-fade-in">
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-dark-300 border-t-dark-900 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-dark-600 font-medium">Loading blogs...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-display font-bold text-dark-900 mb-2">
            Manage Blogs
          </h1>
          <p className="text-dark-600">
            View, edit, and manage all your blog posts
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
        <div className="mb-6 flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-red-800">{error}</p>
          </div>
          <button
            onClick={() => setError('')}
            className="text-red-600 hover:text-red-800"
          >
            ×
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="card p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-11 w-full"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input pl-11 w-full"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="unpublished">Unpublished</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-dark-600">
          Showing {filteredBlogs.length} of {blogs.length} blog{blogs.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Blogs Table/List */}
      {filteredBlogs.length === 0 ? (
        <div className="card p-12 text-center">
          <FileText className="w-16 h-16 text-dark-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-dark-800 mb-2">
            {blogs.length === 0 ? 'No blogs yet' : 'No blogs found'}
          </h3>
          <p className="text-dark-600 mb-6">
            {blogs.length === 0
              ? 'Get started by creating your first blog post'
              : 'Try adjusting your search or filters'}
          </p>
          {blogs.length === 0 && (
            <Link
              to="/admin/create-blog"
              className="btn btn-primary inline-flex items-center gap-2"
            >
              <PlusCircle className="w-5 h-5" />
              Create Your First Blog
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Desktop Table View */}
          <div className="hidden lg:block card overflow-hidden">
            <table className="w-full">
              <thead className="bg-dark-50 border-b border-dark-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-dark-900">
                    Title
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-dark-900">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-dark-900">
                    Created Date
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-dark-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-100">
                {filteredBlogs.map((blog) => (
                  <tr
                    key={blog._id}
                    className="hover:bg-dark-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-dark-900 mb-1">
                          {blog.title}
                        </p>
                        <p className="text-sm text-dark-500 font-mono">
                          /blog/{blog.slug}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`badge ${
                          blog.status === 'published'
                            ? 'badge-success'
                            : blog.status === 'draft'
                            ? 'badge-secondary'
                            : 'badge-warning'
                        }`}
                      >
                        {blog.status === 'published' ? (
                          <Eye className="w-3 h-3 mr-1" />
                        ) : (
                          <EyeOff className="w-3 h-3 mr-1" />
                        )}
                        {blog.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-dark-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{formatDate(blog.createdAt)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleTogglePublish(blog._id, blog.status)}
                          className={`p-2 rounded-lg transition-colors ${
                            blog.status === 'published'
                              ? 'text-yellow-600 hover:bg-yellow-50'
                              : 'text-green-600 hover:bg-green-50'
                          }`}
                          title={
                            blog.status === 'published'
                              ? 'Unpublish'
                              : 'Publish'
                          }
                        >
                          {blog.status === 'published' ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                        <Link
                          to={`/admin/edit-blog/${blog._id}`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteConfirm(blog._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden space-y-4">
            {filteredBlogs.map((blog) => (
              <div key={blog._id} className="card p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-dark-900 mb-1 truncate">
                      {blog.title}
                    </h3>
                    <p className="text-sm text-dark-500 font-mono truncate">
                      /blog/{blog.slug}
                    </p>
                  </div>
                  <span
                    className={`badge ${
                      blog.status === 'published'
                        ? 'badge-success'
                        : blog.status === 'draft'
                        ? 'badge-secondary'
                        : 'badge-warning'
                    } flex-shrink-0`}
                  >
                    {blog.status}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-dark-600 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(blog.createdAt)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleTogglePublish(blog._id, blog.status)}
                    className={`flex-1 btn ${
                      blog.status === 'published'
                        ? 'btn-secondary'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    } flex items-center justify-center gap-2`}
                  >
                    {blog.status === 'published' ? (
                      <>
                        <EyeOff className="w-4 h-4" />
                        Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        Publish
                      </>
                    )}
                  </button>
                  <Link
                    to={`/admin/edit-blog/${blog._id}`}
                    className="btn btn-secondary flex items-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => setDeleteConfirm(blog._id)}
                    className="btn btn-danger flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full animate-scale-in">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-2xl font-display font-bold text-center text-dark-900 mb-2">
              Delete Blog?
            </h3>
            <p className="text-center text-dark-600 mb-6">
              This action cannot be undone. The blog post will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBlogs;