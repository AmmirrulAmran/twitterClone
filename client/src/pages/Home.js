import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [listOfPosts, setListOfPosts] = useState([]); // updates our empty variable listOfPosts each time we refresh via useEffect using the setListOfPostFunction


  const navigate = useNavigate(); // another way to switch pages with passing a parameter
  useEffect(() => {
    axios.get("http://localhost:3001/posts").then((response) => {
      console.log(response);
      setListOfPosts(response.data);
    });
  }, []);

  return (
    <div className="App">
      {listOfPosts.map((value, key) => {
        return (
          <div className="post" onClick={() => {
            navigate(`/post/${value.id}`); //this is where we get the id value when we click on card
          }}>
            <div className="title"> {value.title}</div>
            <div className="body"> {value.postText}</div>
            <div className="footer"> {value.username}</div>
          </div>
        );
      })}
    </div>
  );
}

export default Home;
