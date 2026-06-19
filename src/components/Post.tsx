// src/components/Post.tsx
import { useRef } from 'react';
import { PostType } from '../types';
import PostHeader from './PostHeader';
import PostImage from './PostImage';
import PostActions from './PostActions';
import PostComments from './PostComments';

interface PostProps {
  post: PostType;
}

function Post({ post }: PostProps) {
  // Ref passed to PostActions so the comment icon can focus the input
  const commentInputRef = useRef<HTMLInputElement>(null);

  function focusCommentInput() {
    commentInputRef.current?.focus();
  }

  return (
    <article className="post-card">
      <PostHeader user={post.user} timestamp={post.timestamp} />
      <PostImage imageUrl={post.imageUrl} caption={post.caption} />
      <PostActions initialLikes={post.likes} onCommentClick={focusCommentInput} />
      <PostComments
        initialComments={post.comments}
        caption={post.caption}
        postUsername={post.user.username}
        inputRef={commentInputRef}
      />
    </article>
  );
}

export default Post;
