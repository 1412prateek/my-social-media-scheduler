
import React, { useState } from 'react';
import './App.css';

const PLATFORMS = [
  { name: 'Twitter/X', icon: '🐦' },
  { name: 'Facebook', icon: '📘' },
  { name: 'Instagram', icon: '📸' },
  { name: 'LinkedIn', icon: '💼' },
];

function App() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [scheduledPosts, setScheduledPosts] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handlePlatformToggle = (platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const handleSchedule = (e) => {
    e.preventDefault();
    if (!title || !content || !date || !time || selectedPlatforms.length === 0) return;
    setScheduledPosts([
      ...scheduledPosts,
      {
        title,
        content,
        image: imagePreview,
        platforms: selectedPlatforms,
        date,
        time,
      },
    ]);
    setTitle('');
    setContent('');
    setImage(null);
    setImagePreview(null);
    setSelectedPlatforms([]);
    setDate('');
    setTime('');
  };

  return (
    <div className="scheduler-container">
      <h1 className="main-title">Social Media Scheduler</h1>
      <p className="subtitle">Plan and schedule your social media content in one place</p>
      <div className="main-content">
        <div className="create-post-section">
          <h2>Create Post</h2>
          <div className="create-post-card">
            <h3>Create New Post</h3>
            <form onSubmit={handleSchedule}>
              <label>Title</label>
              <input
                type="text"
                placeholder="Enter post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <label>Content</label>
              <textarea
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              <label>Image (optional)</label>
              <div className="image-upload-box">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="image-preview" />
                ) : (
                  <span>No image selected</span>
                )}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  id="image-upload"
                  onChange={handleImageChange}
                />
                <label htmlFor="image-upload" className="upload-btn">Upload Image</label>
              </div>
              <label>Platforms</label>
              <div className="platforms-row">
                {PLATFORMS.map((p) => (
                  <button
                    type="button"
                    key={p.name}
                    className={`platform-btn${selectedPlatforms.includes(p.name) ? ' selected' : ''}`}
                    onClick={() => handlePlatformToggle(p.name)}
                  >
                    <span className="platform-icon">{p.icon}</span> {p.name}
                  </button>
                ))}
              </div>
              <label>Schedule Date & Time</label>
              <div className="datetime-row">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="schedule-btn">Schedule Post</button>
            </form>
          </div>
        </div>
        <div className="scheduled-posts-section">
          <h2>Scheduled Posts</h2>
          <div className="scheduled-posts-card">
            {scheduledPosts.length === 0 ? (
              <span>No posts scheduled. Create your first post!</span>
            ) : (
              scheduledPosts.map((post, idx) => (
                <div className="scheduled-post" key={idx}>
                  <h4>{post.title}</h4>
                  <p>{post.content}</p>
                  {post.image && <img src={post.image} alt="Post" className="scheduled-image" />}
                  <div className="scheduled-platforms">
                    {post.platforms.map((p) => (
                      <span className="scheduled-platform" key={p}>{p}</span>
                    ))}
                  </div>
                  <div className="scheduled-datetime">
                    {post.date} {post.time}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
