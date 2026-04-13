import { useState, useEffect } from "react";
import { posts } from "../Data/Posts";
import { Link } from "wouter";

const Slider = () => {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % posts.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + posts.length) % posts.length);
  };

  useEffect(() => {
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider">
      <div
        className="slides"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {posts.map((post) => (
          <div
            className="slide"
            key={post.id}
            style={{
              backgroundImage: `url(${post.image})`,
            }}
          >
            <Link href={`/post/${post.id}`}>
              <button>READ MORE</button>
            </Link>
          </div>
        ))}
      </div>

      <button className="prev" onClick={prev}>
        ‹
      </button>
      <button className="next" onClick={next}>
        ›
      </button>

      <div className="dots">
        {posts.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
