import React from "react";
import Card from "./Card";
import { useSelector } from "react-redux";

const Main = () => {
  const { todos } = useSelector((state) => state.todo);
  return (
    <div>
      {todos.map((item) => {
        return (
          <Card
            key={item._id}
            title={item.title}
            id={item._id}
          />
        );
      })}
    </div>
  );
};

export default Main;
