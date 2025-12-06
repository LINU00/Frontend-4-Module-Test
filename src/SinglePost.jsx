import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchPosts } from "../src/redux/postSlice"; 
import './App.css';
const SinglePost = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.posts);
  const { id } = useParams();

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  const filteredPost = posts.find((item) => item.id === Number(id));

  if (loading) return <div className="loader"></div>;

  if (!filteredPost)
    return <p style={{ color: "red" }}>Post not found...</p>;

  return (
    <div>
      <h3 className="heading">{`Details Page For Post With ID ${filteredPost.id}`}</h3>
      <div className="post-container single">
        <div className="post-card singleCard">
          <img src={`https://picsum.photos/200?random=${filteredPost.id}`} />
          <p><b>User ID:</b> {filteredPost.userId}</p>
          <p><b>Title:</b> {filteredPost.title}</p>
          <p><b>Body:</b> {filteredPost.body}</p>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;
