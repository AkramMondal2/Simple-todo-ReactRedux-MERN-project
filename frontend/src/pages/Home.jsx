import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Main from "../components/Main";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, fetchTodos } from "../features/todoSlice";

const Home = () => {
  const dispatch = useDispatch();

  const [text, setText] = useState("");

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div>
      <Header />
      <div className="text-center mt-4">
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          type="text"
          placeholder="Enter Text"
          className="border border-black p-2 w-64"
        />
        <button
          onClick={() => {
            dispatch(addTodo({ title: text }));
            setText("");
          }}
          type="button"
          className="bg-black text-white p-2 ml-4 rounded"
        >
          ADD
        </button>
      </div>
      <Main/>
      <Footer />
    </div>
  );
};

export default Home;
