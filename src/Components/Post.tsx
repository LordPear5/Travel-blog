import { useRoute } from "wouter";
import { posts } from "../Data/Posts";

const Post = () => {
  const [match, params] = useRoute<{ id?: string }>("/post/:id");

  if (!match) return <h1>Page not found</h1>;

  const post = posts.find((p) => p.id === params.id);

  if (!post) return <h1>No post found</h1>;

  return (
    <div className="post">
      <div className="post-container">
        <h1 className="post-title">{post.title}</h1>

        <img src={post.image} alt={post.title} className="post-image" />

        <p className="post-content">{post.content}</p>
      </div>
    </div>
  );
};

export default Post;
