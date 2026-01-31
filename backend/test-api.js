// Complete Automated API Test Script
// Run with: node test-api.js

const axios = require('axios');

const BASE_URL = 'http://localhost:3001/api';
let authToken = '';
let createdBlogId = '';

// Color codes for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(colors[color] + message + colors.reset);
}

function printSeparator() {
  log('='.repeat(70), 'blue');
}

// Test 1: Login
async function testLogin() {
  try {
    log('\n📝 Test 1: Login', 'cyan');
    log('Testing admin authentication...', 'blue');
    
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      username: 'admin',
      password: 'admin123'
    });
    
    authToken = response.data.token;
    log('✅ Login successful', 'green');
    log(`   Token: ${authToken.substring(0, 30)}...`, 'yellow');
    log(`   User: ${response.data.user.username}`, 'yellow');
    log(`   Role: ${response.data.user.role}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Login failed: ' + error.message, 'red');
    if (error.response) {
      log(`   Status: ${error.response.status}`, 'red');
      log(`   Message: ${JSON.stringify(error.response.data)}`, 'red');
    }
    return false;
  }
}

// Test 2: Verify Token
async function testVerifyToken() {
  try {
    log('\n📝 Test 2: Verify Token', 'cyan');
    log('Verifying JWT token...', 'blue');
    
    const response = await axios.post(
      `${BASE_URL}/auth/verify`,
      {},
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Token verified successfully', 'green');
    log(`   User: ${response.data.user.username}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Token verification failed: ' + error.message, 'red');
    return false;
  }
}

// Test 3: Generate Titles
async function testTitleGeneration() {
  try {
    log('\n📝 Test 3: Generate Blog Titles', 'cyan');
    log('Generating 5 AI-powered blog titles...', 'blue');
    
    const response = await axios.post(
      `${BASE_URL}/ai/generate-titles`,
      { topic: 'Healthy Eating Habits' },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Titles generated successfully', 'green');
    log(`   Total titles: ${response.data.titles.length}`, 'yellow');
    response.data.titles.forEach((title, i) => {
      log(`   ${i + 1}. ${title}`, 'yellow');
    });
    return response.data.titles[0];
  } catch (error) {
    log('❌ Title generation failed: ' + error.message, 'red');
    if (error.response) {
      log(`   Error: ${JSON.stringify(error.response.data)}`, 'red');
    }
    return null;
  }
}

// Test 4: Generate Article
async function testArticleGeneration(title) {
  try {
    log('\n📝 Test 4: Generate Article Content', 'cyan');
    log(`Generating article for: "${title}"`, 'blue');
    
    const response = await axios.post(
      `${BASE_URL}/ai/generate-article`,
      { title },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Article generated successfully', 'green');
    log(`   Word count: ${response.data.wordCount} words`, 'yellow');
    log(`   Content preview (first 150 chars):`, 'yellow');
    log(`   ${response.data.content.substring(0, 150).replace(/\n/g, ' ')}...`, 'yellow');
    
    // Check if content is within word limit
    if (response.data.wordCount >= 800 && response.data.wordCount <= 1000) {
      log(`   ✓ Word count within target range (800-1000)`, 'green');
    } else {
      log(`   ⚠ Word count outside target range`, 'yellow');
    }
    
    return response.data.content;
  } catch (error) {
    log('❌ Article generation failed: ' + error.message, 'red');
    if (error.response) {
      log(`   Error: ${JSON.stringify(error.response.data)}`, 'red');
    }
    return null;
  }
}

// Test 5: Generate Image
async function testImageGeneration(title) {
  try {
    log('\n📝 Test 5: Generate Featured Image', 'cyan');
    log(`Generating image for: "${title}"`, 'blue');
    
    const response = await axios.post(
      `${BASE_URL}/ai/generate-image`,
      { title },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Image generated successfully', 'green');
    log(`   Image prompt: ${response.data.imagePrompt}`, 'yellow');
    log(`   Placeholder URL: ${response.data.imageUrl.substring(0, 60)}...`, 'yellow');
    return response.data.imageUrl;
  } catch (error) {
    log('❌ Image generation failed: ' + error.message, 'red');
    if (error.response) {
      log(`   Error: ${JSON.stringify(error.response.data)}`, 'red');
    }
    return null;
  }
}

// Test 6: Create Blog
async function testCreateBlog(title, content, imageUrl) {
  try {
    log('\n📝 Test 6: Create Blog Post', 'cyan');
    log('Creating new blog with generated content...', 'blue');
    
    const response = await axios.post(
      `${BASE_URL}/blogs`,
      {
        title,
        content,
        featuredImage: imageUrl,
        internalLinks: [
          { text: 'Related Article', url: '/blog/related-post' },
          { text: 'Another Post', url: '/blog/another-post' }
        ]
      },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    createdBlogId = response.data.blog._id;
    
    log('✅ Blog created successfully', 'green');
    log(`   ID: ${response.data.blog._id}`, 'yellow');
    log(`   Title: ${response.data.blog.title}`, 'yellow');
    log(`   Slug: ${response.data.blog.slug}`, 'yellow');
    log(`   Status: ${response.data.blog.status}`, 'yellow');
    log(`   Word Count: ${response.data.blog.wordCount}`, 'yellow');
    log(`   Internal Links: ${response.data.blog.internalLinks.length}`, 'yellow');
    log(`   Created: ${new Date(response.data.blog.createdAt).toLocaleString()}`, 'yellow');
    
    return response.data.blog._id;
  } catch (error) {
    log('❌ Blog creation failed: ' + error.message, 'red');
    if (error.response) {
      log(`   Error: ${JSON.stringify(error.response.data)}`, 'red');
    }
    return null;
  }
}

// Test 7: Get All Blogs
async function testGetAllBlogs() {
  try {
    log('\n📝 Test 7: Get All Blogs', 'cyan');
    log('Fetching all blogs...', 'blue');
    
    const response = await axios.get(`${BASE_URL}/blogs`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    log('✅ Blogs retrieved successfully', 'green');
    log(`   Total count: ${response.data.count}`, 'yellow');
    
    if (response.data.blogs.length > 0) {
      log(`   Recent blogs:`, 'yellow');
      response.data.blogs.slice(0, 3).forEach((blog, i) => {
        log(`   ${i + 1}. ${blog.title} (${blog.status})`, 'yellow');
      });
    }
    
    return true;
  } catch (error) {
    log('❌ Get blogs failed: ' + error.message, 'red');
    return false;
  }
}

// Test 8: Get Single Blog
async function testGetSingleBlog(blogId) {
  try {
    log('\n📝 Test 8: Get Single Blog', 'cyan');
    log(`Fetching blog with ID: ${blogId}`, 'blue');
    
    const response = await axios.get(`${BASE_URL}/blogs/${blogId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    log('✅ Blog retrieved successfully', 'green');
    log(`   Title: ${response.data.blog.title}`, 'yellow');
    log(`   Status: ${response.data.blog.status}`, 'yellow');
    log(`   Slug: ${response.data.blog.slug}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Get single blog failed: ' + error.message, 'red');
    return false;
  }
}

// Test 9: Update Blog
async function testUpdateBlog(blogId) {
  try {
    log('\n📝 Test 9: Update Blog', 'cyan');
    log('Updating blog content...', 'blue');
    
    const response = await axios.put(
      `${BASE_URL}/blogs/${blogId}`,
      {
        title: 'Updated: Healthy Eating Guide 2026',
        content: '<h2>Updated Content</h2><p>This is the updated content for testing.</p>'
      },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Blog updated successfully', 'green');
    log(`   New title: ${response.data.blog.title}`, 'yellow');
    log(`   Updated at: ${new Date(response.data.blog.updatedAt).toLocaleString()}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Update blog failed: ' + error.message, 'red');
    return false;
  }
}

// Test 10: Add Internal Link
async function testAddInternalLink(blogId) {
  try {
    log('\n📝 Test 10: Add Internal Link', 'cyan');
    log('Adding internal link to blog...', 'blue');
    
    const response = await axios.post(
      `${BASE_URL}/blogs/${blogId}/internal-links`,
      {
        text: 'Check out our nutrition guide',
        url: '/blog/nutrition-guide'
      },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Internal link added successfully', 'green');
    log(`   Total links: ${response.data.blog.internalLinks.length}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Add internal link failed: ' + error.message, 'red');
    return false;
  }
}

// Test 11: Test External Link Rejection
async function testExternalLinkRejection(blogId) {
  try {
    log('\n📝 Test 11: Test External Link Rejection', 'cyan');
    log('Attempting to add external link (should fail)...', 'blue');
    
    await axios.post(
      `${BASE_URL}/blogs/${blogId}/internal-links`,
      {
        text: 'External Link',
        url: 'https://google.com'
      },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('❌ External link was accepted (SHOULD HAVE FAILED)', 'red');
    return false;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      log('✅ External link correctly rejected', 'green');
      log(`   Message: ${error.response.data.message}`, 'yellow');
      return true;
    }
    log('❌ Unexpected error: ' + error.message, 'red');
    return false;
  }
}

// Test 12: Publish Blog
async function testPublishBlog(blogId) {
  try {
    log('\n📝 Test 12: Publish Blog', 'cyan');
    log('Publishing blog...', 'blue');
    
    const response = await axios.patch(
      `${BASE_URL}/blogs/${blogId}/publish`,
      {},
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Blog published successfully', 'green');
    log(`   Status: ${response.data.blog.status}`, 'yellow');
    log(`   Published at: ${new Date(response.data.blog.publishedAt).toLocaleString()}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Publish blog failed: ' + error.message, 'red');
    return false;
  }
}

// Test 13: Unpublish Blog
async function testUnpublishBlog(blogId) {
  try {
    log('\n📝 Test 13: Unpublish Blog', 'cyan');
    log('Unpublishing blog...', 'blue');
    
    const response = await axios.patch(
      `${BASE_URL}/blogs/${blogId}/unpublish`,
      {},
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    log('✅ Blog unpublished successfully', 'green');
    log(`   Status: ${response.data.blog.status}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Unpublish blog failed: ' + error.message, 'red');
    return false;
  }
}

// Test 14: Delete Blog
async function testDeleteBlog(blogId) {
  try {
    log('\n📝 Test 14: Delete Blog', 'cyan');
    log('Deleting blog...', 'blue');
    
    const response = await axios.delete(`${BASE_URL}/blogs/${blogId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    log('✅ Blog deleted successfully', 'green');
    log(`   Message: ${response.data.message}`, 'yellow');
    return true;
  } catch (error) {
    log('❌ Delete blog failed: ' + error.message, 'red');
    return false;
  }
}

// Test 15: Test Invalid Token
async function testInvalidToken() {
  try {
    log('\n📝 Test 15: Invalid Token Handling', 'cyan');
    log('Testing with invalid token...', 'blue');
    
    await axios.get(`${BASE_URL}/blogs`, {
      headers: { Authorization: 'Bearer invalid_token_12345' }
    });
    
    log('❌ Invalid token was accepted (SHOULD HAVE FAILED)', 'red');
    return false;
  } catch (error) {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      log('✅ Invalid token correctly rejected', 'green');
      log(`   Status: ${error.response.status}`, 'yellow');
      log(`   Message: ${error.response.data.message}`, 'yellow');
      return true;
    }
    log('❌ Unexpected error: ' + error.message, 'red');
    return false;
  }
}

// Main test runner
async function runAllTests() {
  console.clear();
  log('🚀 BLOG ADMIN API - COMPLETE TEST SUITE', 'magenta');
  printSeparator();
  log(`Base URL: ${BASE_URL}`, 'cyan');
  log(`Started: ${new Date().toLocaleString()}`, 'cyan');
  printSeparator();
  
  let passedTests = 0;
  let failedTests = 0;
  const startTime = Date.now();
  
  // Authentication Tests
  const loginSuccess = await testLogin();
  loginSuccess ? passedTests++ : failedTests++;
  
  if (!loginSuccess) {
    log('\n❌ Tests stopped - Login failed', 'red');
    log('Please check if server is running on port 6000', 'yellow');
    return;
  }
  
  const verifySuccess = await testVerifyToken();
  verifySuccess ? passedTests++ : failedTests++;
  
  // AI Generation Tests
  const selectedTitle = await testTitleGeneration();
  selectedTitle ? passedTests++ : failedTests++;
  
  if (!selectedTitle) {
    log('\n⚠️ Continuing tests with fallback title...', 'yellow');
  }
  
  const title = selectedTitle || 'Healthy Eating Guide for Beginners';
  
  const content = await testArticleGeneration(title);
  content ? passedTests++ : failedTests++;
  
  const imageUrl = await testImageGeneration(title);
  imageUrl ? passedTests++ : failedTests++;
  
  // Blog CRUD Tests
  const blogId = await testCreateBlog(
    title, 
    content || '<p>Fallback content for testing</p>', 
    imageUrl || 'https://placehold.co/1200x630'
  );
  blogId ? passedTests++ : failedTests++;
  
  if (!blogId) {
    log('\n❌ Tests stopped - Blog creation failed', 'red');
    printTestSummary(passedTests, failedTests, startTime);
    return;
  }
  
  (await testGetAllBlogs()) ? passedTests++ : failedTests++;
  (await testGetSingleBlog(blogId)) ? passedTests++ : failedTests++;
  (await testUpdateBlog(blogId)) ? passedTests++ : failedTests++;
  (await testAddInternalLink(blogId)) ? passedTests++ : failedTests++;
  (await testExternalLinkRejection(blogId)) ? passedTests++ : failedTests++;
  (await testPublishBlog(blogId)) ? passedTests++ : failedTests++;
  (await testUnpublishBlog(blogId)) ? passedTests++ : failedTests++;
  
  // Security Tests
  (await testInvalidToken()) ? passedTests++ : failedTests++;
  
  // Optional: Delete the test blog
  log('\n⚠️ Keeping test blog for inspection. To delete, uncomment line below.', 'yellow');
  // (await testDeleteBlog(blogId)) ? passedTests++ : failedTests++;
  
  // Print final summary
  printTestSummary(passedTests, failedTests, startTime);
}

function printTestSummary(passed, failed, startTime) {
  const endTime = Date.now();
  const duration = ((endTime - startTime) / 1000).toFixed(2);
  
  printSeparator();
  log('\n📊 TEST SUMMARY', 'magenta');
  printSeparator();
  log(`Total Tests: ${passed + failed}`, 'cyan');
  log(`✅ Passed: ${passed}`, 'green');
  log(`❌ Failed: ${failed}`, failed > 0 ? 'red' : 'green');
  log(`⏱️  Duration: ${duration}s`, 'cyan');
  
  if (createdBlogId) {
    log(`\n📝 Created Blog ID: ${createdBlogId}`, 'yellow');
    log(`   View in MongoDB: mongodb://localhost:27017/blog-admin`, 'yellow');
  }
  
  printSeparator();
  
  if (failed === 0) {
    log('\n🎉 ALL TESTS PASSED! Your API is working perfectly!', 'green');
  } else {
    log(`\n⚠️  ${failed} test(s) failed. Please review the errors above.`, 'yellow');
  }
  
  printSeparator();
}

// Run the tests
runAllTests().catch(error => {
  log(`\n❌ Unexpected error: ${error.message}`, 'red');
  console.error(error);
  process.exit(1);
});