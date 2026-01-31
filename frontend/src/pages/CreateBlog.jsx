import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { aiAPI, blogAPI } from '../services/api';
import {
  Sparkles,
  Wand2,
  Image as ImageIcon,
  Link as LinkIcon,
  Check,
  X,
  ArrowRight,
  ArrowLeft,
  Save,
  RefreshCw,
  AlertCircle,
  Edit3
} from 'lucide-react';

const CreateBlog = () => {
  const navigate = useNavigate();
  
  // Step management
  const [currentStep, setCurrentStep] = useState(1);
  
  // Form data
  const [topic, setTopic] = useState('');
  const [titleSuggestions, setTitleSuggestions] = useState([]);
  const [selectedTitle, setSelectedTitle] = useState('');
  const [articleContent, setArticleContent] = useState('');
  const [slug, setSlug] = useState('');
  const [featuredImage, setFeaturedImage] = useState(null);
  const [internalLinks, setInternalLinks] = useState([]);
  
  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingSlug, setEditingSlug] = useState(false);

  // Generate slug from title
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();
  };

  // Step 1: Generate title suggestions
  const handleGenerateTitles = async () => {
    if (!topic.trim()) {
      setError('Please enter a blog topic');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await aiAPI.generateTitles(topic);
      setTitleSuggestions(response.titles);
      setCurrentStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate titles. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Generate article content
  const handleSelectTitle = async (title) => {
    setSelectedTitle(title);
    setLoading(true);
    setError('');
    
    try {
      const response = await aiAPI.generateArticle(title);
      setArticleContent(response.content);
      
      // Auto-generate slug
      const autoSlug = generateSlug(title);
      setSlug(autoSlug);
      
      setCurrentStep(3);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate article. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Regenerate article
  const handleRegenerateArticle = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await aiAPI.generateArticle(selectedTitle);
      setArticleContent(response.content);
      setSuccess('Article regenerated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to regenerate article. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Generate featured image
  const handleGenerateImage = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await aiAPI.generateImage(selectedTitle);
      
      setFeaturedImage({
        url: response.imageUrl,
        alt: selectedTitle,
        prompt: response.imagePrompt
      });
      
      setSuccess('Image generated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Image generation error:', err);
      setError(err.response?.data?.message || 'Failed to generate image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Add internal link
  const handleAddInternalLink = () => {
    const linkText = prompt('Enter link text:');
    if (!linkText) return;
    
    const linkUrl = prompt('Enter internal URL (e.g., /blog/post-slug):');
    if (!linkUrl) return;
    
    // Validate that it's an internal link
    if (linkUrl.startsWith('http://') || linkUrl.startsWith('https://')) {
      alert('Only internal links are allowed. Please use a relative URL like /blog/post-slug');
      return;
    }
    
    setInternalLinks([...internalLinks, { text: linkText, url: linkUrl }]);
  };

  // Remove internal link
  const handleRemoveLink = (index) => {
    setInternalLinks(internalLinks.filter((_, i) => i !== index));
  };

  // Update slug
  const handleSlugChange = (e) => {
    const newSlug = e.target.value
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-');
    setSlug(newSlug);
  };

  // Save as draft
  const handleSaveDraft = async () => {
    setLoading(true);
    setError('');

    try {
      const blogData = {
        title: selectedTitle,
        content: articleContent,
        slug,
        featuredImage: featuredImage?.url || null,
        internalLinks,
        status: 'draft'
      };

      await blogAPI.createBlog(blogData);
      setSuccess('Blog saved as draft!');
      
      setTimeout(() => {
        navigate('/admin/manage-blogs');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save blog. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Publish blog
  const handlePublish = async () => {
    setLoading(true);
    setError('');

    try {
      const blogData = {
        title: selectedTitle,
        content: articleContent,
        slug,
        featuredImage: featuredImage?.url || null,
        internalLinks,
        status: 'published'
      };

      const response = await blogAPI.createBlog(blogData);
      
      // Publish immediately
      await blogAPI.publishBlog(response.blog._id);
      
      setSuccess('Blog published successfully!');
      
      setTimeout(() => {
        navigate('/admin/manage-blogs');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to publish blog. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold text-dark-900 mb-2">
          Create New Blog
        </h1>
        <p className="text-dark-600">
          Use AI to generate engaging blog content in minutes
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[
            { num: 1, title: 'Topic' },
            { num: 2, title: 'Title' },
            { num: 3, title: 'Content' }
          ].map((step, idx) => (
            <React.Fragment key={step.num}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  currentStep >= step.num
                    ? 'bg-dark-900 text-white'
                    : 'bg-dark-200 text-dark-600'
                }`}>
                  {currentStep > step.num ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.num
                  )}
                </div>
                <span className={`font-medium ${
                  currentStep >= step.num ? 'text-dark-900' : 'text-dark-500'
                }`}>
                  {step.title}
                </span>
              </div>
              {idx < 2 && (
                <div className={`flex-1 h-1 mx-4 rounded-full transition-all ${
                  currentStep > step.num ? 'bg-dark-900' : 'bg-dark-200'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="mb-6 flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg animate-scale-in">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-800">{error}</p>
          <button onClick={() => setError('')} className="ml-auto">
            <X className="w-4 h-4 text-red-600" />
          </button>
        </div>
      )}

      {success && (
        <div className="mb-6 flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg animate-scale-in">
          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-green-800">{success}</p>
        </div>
      )}

      {/* Step 1: Enter Topic */}
      {currentStep === 1 && (
        <div className="card p-8 animate-slide-up">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-dark-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-display font-bold text-dark-900 mb-2">
                What's your blog about?
              </h2>
              <p className="text-dark-600">
                Enter a topic and AI will suggest engaging titles
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-dark-800 mb-2">
                  Blog Topic
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Parenting Tips, Digital Marketing, Healthy Recipes"
                  className="input text-lg"
                  disabled={loading}
                />
                <p className="text-sm text-dark-500 mt-2">
                  Be specific for better results
                </p>
              </div>

              <button
                onClick={handleGenerateTitles}
                disabled={loading || !topic.trim()}
                className="w-full btn btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Generating titles...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Wand2 className="w-5 h-5" />
                    Generate Title Suggestions
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Select Title */}
      {currentStep === 2 && (
        <div className="space-y-6 animate-slide-up">
          <div className="card p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-display font-bold text-dark-900 mb-2">
                Choose Your Title
              </h2>
              <p className="text-dark-600">
                Select the title that best fits your content
              </p>
            </div>

            <div className="space-y-4">
              {titleSuggestions.map((title, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectTitle(title)}
                  disabled={loading}
                  className="w-full p-6 text-left border-2 border-dark-200 rounded-xl hover:border-dark-900 hover:bg-dark-50 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-dark-900 group-hover:text-dark-700 mb-2">
                        {title}
                      </h3>
                      <p className="text-sm text-dark-600">
                        Click to generate article with this title
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-dark-400 group-hover:text-dark-900 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="btn btn-secondary flex items-center gap-2"
                disabled={loading}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={handleGenerateTitles}
                className="btn btn-secondary flex items-center gap-2"
                disabled={loading}
              >
                <RefreshCw className="w-4 h-4" />
                Regenerate Titles
              </button>
            </div>
          </div>

          {loading && (
            <div className="card p-8">
              <div className="flex flex-col items-center justify-center py-8">
                <div className="w-12 h-12 border-4 border-dark-300 border-t-dark-900 rounded-full animate-spin mb-4"></div>
                <p className="text-dark-600 font-medium">Generating your article...</p>
                <p className="text-sm text-dark-500 mt-2">This may take a moment</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Edit & Enhance */}
      {currentStep === 3 && (
        <div className="space-y-6 animate-slide-up">
          {/* Article Editor */}
          <div className="card p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-dark-900">
                Edit Your Article
              </h2>
              <button
                onClick={handleRegenerateArticle}
                disabled={loading}
                className="btn btn-secondary flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Regenerate
              </button>
            </div>

            <div className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={selectedTitle}
                  onChange={(e) => setSelectedTitle(e.target.value)}
                  className="input text-xl font-semibold"
                />
              </div>

              {/* Article Content */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 mb-2">
                  Article Content
                </label>
                <div className="border border-dark-200 rounded-lg p-6 bg-white">
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setArticleContent(e.currentTarget.innerHTML)}
                    dangerouslySetInnerHTML={{ __html: articleContent }}
                    className="blog-editor outline-none min-h-[400px] prose max-w-none"
                  />
                </div>
                <p className="text-sm text-dark-500 mt-2">
                  Click to edit the content directly
                </p>
              </div>
            </div>
          </div>

          {/* URL Slug */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-dark-900 mb-4 flex items-center gap-2">
              <LinkIcon className="w-5 h-5" />
              URL Slug
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-dark-500">/blog/</span>
                  {editingSlug ? (
                    <input
                      type="text"
                      value={slug}
                      onChange={handleSlugChange}
                      className="input flex-1"
                      autoFocus
                    />
                  ) : (
                    <span className="font-mono text-dark-900">{slug}</span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setEditingSlug(!editingSlug)}
                className="btn btn-secondary flex items-center gap-2"
              >
                {editingSlug ? (
                  <>
                    <Check className="w-4 h-4" />
                    Done
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4" />
                    Edit
                  </>
                )}
              </button>
            </div>
            <p className="text-sm text-dark-500 mt-2">
              SEO-friendly URL for your blog post
            </p>
          </div>

          {/* Featured Image */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-dark-900 mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Featured Image
            </h3>
            
            {featuredImage ? (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden bg-dark-100">
                  <img
                    src={featuredImage.url}
                    alt={featuredImage.alt || selectedTitle}
                    className="w-full h-64 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="20" dy="10.5" font-weight="bold" x="50%25" y="50%25" text-anchor="middle"%3EImage failed to load%3C/text%3E%3C/svg%3E';
                    }}
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleGenerateImage}
                    disabled={loading}
                    className="btn btn-secondary flex items-center gap-2"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    Regenerate
                  </button>
                  <button
                    onClick={() => setFeaturedImage(null)}
                    className="btn btn-secondary text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleGenerateImage}
                disabled={loading}
                className="w-full py-8 border-2 border-dashed border-dark-300 rounded-lg hover:border-dark-900 hover:bg-dark-50 transition-all flex flex-col items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-12 h-12 border-4 border-dark-300 border-t-dark-900 rounded-full animate-spin"></div>
                    <p className="text-dark-900 font-semibold">Generating image...</p>
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-12 h-12 text-dark-400" />
                    <div>
                      <p className="text-dark-900 font-semibold">Generate Featured Image</p>
                      <p className="text-sm text-dark-600">AI will create an image based on your title</p>
                    </div>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Internal Links */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-dark-900 mb-4 flex items-center gap-2">
              <LinkIcon className="w-5 h-5" />
              Internal Links
            </h3>
            
            {internalLinks.length > 0 && (
              <div className="space-y-2 mb-4">
                {internalLinks.map((link, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-dark-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-dark-900">{link.text}</p>
                      <p className="text-sm text-dark-600 font-mono">{link.url}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveLink(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={handleAddInternalLink}
              className="btn btn-secondary w-full flex items-center justify-center gap-2"
            >
              <LinkIcon className="w-4 h-4" />
              Add Internal Link
            </button>
            <p className="text-sm text-dark-500 mt-2">
              Only internal links are allowed (e.g., /blog/other-post)
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={() => setCurrentStep(2)}
              className="btn btn-secondary flex items-center gap-2"
              disabled={loading}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            
            <div className="flex gap-3">
              <button
                onClick={handleSaveDraft}
                disabled={loading}
                className="btn btn-secondary flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save as Draft
              </button>
              <button
                onClick={handlePublish}
                disabled={loading}
                className="btn btn-primary flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Publishing...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    Publish Now
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateBlog;