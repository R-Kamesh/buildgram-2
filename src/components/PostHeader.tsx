// src/components/PostHeader.tsx
import { Link } from 'react-router-dom';
import { User } from '../types';

interface PostHeaderProps {
  user: User;
  timestamp: string;
}

function PostHeader({ user, timestamp }: PostHeaderProps) {
  return (
    <div className="post-header">
      <Link to={`/profile/${user.username}`} className="post-header-user">
        <img src={user.avatarUrl} alt={user.username} className="post-header-avatar" />
        <span className="post-header-username">{user.username}</span>
      </Link>
      <span className="post-header-timestamp">{timestamp}</span>
    </div>
  );
}

export default PostHeader;
