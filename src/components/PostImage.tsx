// src/components/PostImage.tsx

interface PostImageProps {
  imageUrl: string;
  caption: string;
}

function PostImage({ imageUrl, caption }: PostImageProps) {
  return (
    <div className="post-image-wrapper">
      <img src={imageUrl} alt={caption} className="post-image" loading="lazy" />
    </div>
  );
}

export default PostImage;
