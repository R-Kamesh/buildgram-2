// src/components/PostActions.tsx
import { useState } from 'react';

interface PostActionsProps {
  initialLikes: number;
  onCommentClick: () => void;
}

function PostActions({ initialLikes, onCommentClick }: PostActionsProps) {
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [likeCount, setLikeCount] = useState<number>(initialLikes);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  function handleLike() {
    setIsLiked((prev) => !prev);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  }

  function handleSave() {
    setIsSaved((prev) => !prev);
  }

  return (
    <div className="post-actions">
      {/* Left group: Like, Comment, Share */}
      <div className="post-actions-left">
        {/* Like */}
        <button
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          title={isLiked ? 'Unlike' : 'Like'}
          aria-pressed={isLiked}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="2"
            fill={isLiked ? '#e53e3e' : 'none'}
            stroke={isLiked ? '#e53e3e' : 'currentColor'}>
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </button>

        {/* Comment */}
        <button className="action-btn" onClick={onCommentClick} title="Comment">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </button>

        {/* Share */}
        <button className="action-btn" title="Share">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>

      {/* Right group: Save */}
      <button
        className={`action-btn ${isSaved ? 'saved' : ''}`}
        onClick={handleSave}
        title={isSaved ? 'Unsave' : 'Save'}
        aria-pressed={isSaved}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="2"
          fill={isSaved ? 'currentColor' : 'none'}
          stroke="currentColor">
          <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
        </svg>
      </button>

      {/* Like count shown below actions */}
      <div className="post-like-count">
        <span>{likeCount.toLocaleString()} {likeCount === 1 ? 'like' : 'likes'}</span>
      </div>
    </div>
  );
}

export default PostActions;
