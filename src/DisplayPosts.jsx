import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../src/redux/postSlice";
import { useNavigate } from "react-router-dom";

export default function DisplayPosts() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts, loading, error } = useSelector((s) => s.posts);
  const [expandedBodyId, setExpandedBodyId] = useState(null);
  const [expandedTitleId, setExpandedTitleId] = useState(null);

  useEffect(() => {
  
    if (posts.length === 0) dispatch(fetchPosts());
  }, [dispatch, posts.length]);

  const toggleBody = (id) =>
    setExpandedBodyId((cur) => (cur === id ? null : id));
  const toggleTitle = (id) =>
    setExpandedTitleId((cur) => (cur === id ? null : id));

  const goToPost = (id) => {
    navigate(`/item/${id}`);
  };

  if (loading) return <div className="loader">Loading posts...</div>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="list-wrap">
      <h2 className="list-heading">All Posts</h2>
      <div className="post-grid">
        {posts.map((p) => (
          <div key={p.id} className="post-card" onClick={() => goToPost(p.id)}>
            <img
              className="post-img"
              src={`https://picsum.photos/300?random=${p.id}`}
              alt={p.title}
            />
            <div className="post-content" onClick={(e) => e.stopPropagation()}>
              <p className="meta"><strong>User ID:</strong> {p.userId}</p>

              <p className="title">
                <strong>Title: </strong>
                {expandedTitleId === p.id ? p.title : (p.title.length > 30 ? p.title.slice(0, 30) + "..." : p.title)}
              </p>
              {p.title.length > 30 && (
                <button className="read-btn" onClick={() => toggleTitle(p.id)}>
                  {expandedTitleId === p.id ? "Read Less" : "Read More"}
                </button>
              )}

              <p className="body">
                <strong>Body: </strong>
                {expandedBodyId === p.id ? p.body : (p.body.length > 80 ? p.body.slice(0, 80) + "..." : p.body)}
              </p>
              {p.body.length > 80 && (
                <button className="read-btn" onClick={() => toggleBody(p.id)}>
                  {expandedBodyId === p.id ? "Read Less" : "Read More"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
