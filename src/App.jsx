import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./redux/postSlice";
import DisplayPosts from "./DisplayPosts";
import "./App.css";
import { Route, Routes, useLocation } from "react-router-dom";
import SinglePost from "./SinglePost";

const App = () => {


  return (
    <div>
       <h1 className="main-heading">Social Media App</h1>
     <div className="underline"></div>
      <Routes>
        <Route path="/item/:id" element={<SinglePost />} />
        <Route path="/" element={<DisplayPosts/>}/>
      </Routes>

    
    </div>
  );
};

export default App;
