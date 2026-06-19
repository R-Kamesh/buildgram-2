// src/components/PostComments.tsx
import { useState, useRef } from 'react';
import { Comment } from '../types';
import { currentUser } from '../mockData';

interface PostCommentsProps {
  initialComments: Comment[];
  caption: string;
  postUsername: string;
  inputRef?: React.RefObject<HTMLInputElement>;
}

function PostComments({ initialComments, caption, postUsername, inputRef }: PostCommentsProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [inputText, setInputText] = useState<string>('');
  const [showAll, setShowAll] = useState<boolean>(false);

  const localRef = useRef<HTMLInputElement>(null);
  const activeRef = inputRef ?? localRef;

  const PREVIEW_COUNT = 2;
  const visibleComments = showAll ? comments : comments.slice(-PREVIEW_COUNT);

  function handleSubmit() {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      user: currentUser,
      text: trimmed,
      timestamp: 'Just now',
    };

    // Immutable update — never mutate state directly
    setComments((prev) => [...prev, newComment]);
    setInputText('');
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSubmit();
  }

  return (
    <div className="post-comments">
      {/* Caption */}
      <div className="post-caption">
        <span className="comment-username">{postUsername}</span>{' '}
        <span>{caption}</span>
      </div>

      {/* Show more toggle */}
      {comments.length > PREVIEW_COUNT && !showAll && (
        <button className="show-more-btn" onClick={() => setShowAll(true)}>
          View all {comments.length} comments
        </button>
      )}

      {/* Comment list */}
      <ul className="comment-list">
        {visibleComments.map((comment) => (
          <li key={comment.id} className="comment-item">
            <span className="comment-username">{comment.user.username}</span>{' '}
            <span className="comment-text">{comment.text}</span>
            <span className="comment-timestamp">{comment.timestamp}</span>
          </li>
        ))}
      </ul>

      {/* Controlled input */}
      <div className="comment-input-row">
        <img
          src={currentUser.avatarUrl}
          alt={currentUser.username}
          className="comment-input-avatar"
        />
        <input
          ref={activeRef}
          type="text"
          className="comment-input"
          placeholder="Add a comment…"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="comment-post-btn"
          onClick={handleSubmit}
          disabled={!inputText.trim()}
        >
          Post
        </button>
      </div>
    </div>
  );
}

export default PostComments;
