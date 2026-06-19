// src/components/ProfilePage.tsx
import { useParams, Link } from 'react-router-dom';
import { mockPosts, currentUser } from '../mockData';

function ProfilePage() {
  const { username } = useParams<{ username: string }>();

  // Filter posts belonging to this user
  const userPosts = mockPosts.filter((p) => p.user.username === username);

  // Get profile info from the first post, or fall back to currentUser if it's our own profile
  const profileUser =
    userPosts.length > 0
      ? userPosts[0].user
      : username === currentUser.username
      ? currentUser
      : null;

  if (!profileUser) {
    return (
      <div className="profile-not-found">
        <h2>User not found</h2>
        <Link to="/" className="back-link">← Back to Feed</Link>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Header */}
      <div className="profile-header">
        <img src={profileUser.avatarUrl} alt={profileUser.username} className="profile-avatar" />
        <div className="profile-info">
          <h1 className="profile-username">@{profileUser.username}</h1>
          {profileUser.bio && <p className="profile-bio">{profileUser.bio}</p>}

          <div className="profile-stats">
            <div className="profile-stat">
              <span className="stat-number">{profileUser.postCount ?? userPosts.length}</span>
              <span className="stat-label">posts</span>
            </div>
            <div className="profile-stat">
              <span className="stat-number">
                {profileUser.followerCount?.toLocaleString() ?? '—'}
              </span>
              <span className="stat-label">followers</span>
            </div>
            <div className="profile-stat">
              <span className="stat-number">
                {profileUser.followingCount?.toLocaleString() ?? '—'}
              </span>
              <span className="stat-label">following</span>
            </div>
          </div>
        </div>
      </div>

      {/* Back link */}
      <Link to="/" className="back-link">← Back to Feed</Link>

      {/* Post grid */}
      {userPosts.length > 0 ? (
        <div className="profile-grid">
          {userPosts.map((post) => (
            <div key={post.id} className="profile-grid-item">
              <img src={post.imageUrl} alt={post.caption} className="profile-grid-img" />
              <div className="profile-grid-overlay">
                <span>❤️ {post.likes}</span>
                <span>💬 {post.comments.length}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="profile-empty">No posts yet.</p>
      )}
    </div>
  );
}

export default ProfilePage;
