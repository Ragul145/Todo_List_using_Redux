import React, { useState } from "react";
import {
  TodoButton,
  TodoContainer,
  TodoItem,
  TodoItemContainer,
  TodoListContainer,
  TodoText,
  EditButton,
  DeleteButton,
} from "../../Styles/todo";
import CustomTextField from "../shared/CustomTextField";
import { useDispatch, useSelector } from "react-redux";
import { notifyUser, setTodoList } from "../../Redux/todoSlice";
import CustomIconButton from "../shared/CustomIconButton";

const Todo = () => {
  const dispatch = useDispatch();
  const [todo, setTodo] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const todoData = useSelector((state) => state?.todo?.todoList);

  const handleTodo = (value) => {
    setTodo(value);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setTodo(todoData[index]);
  };

  const handleDelete = (index) => {
    const todoList = [...todoData];
    todoList.splice(index, 1);
    dispatch(setTodoList(todoList));
    dispatch(
      notifyUser({ message: "Data Deleted Successfully", typr: "Sucess" })
    );
  };

  const addTodo = () => {
    if (!todo) {
      dispatch(
        notifyUser({ message: "Please Enter a Todo Item", type: "error" })
      );
      return;
    }

    if (editIndex !== null) {
      const updatedTodoList = [...todoData];
      updatedTodoList[editIndex] = todo;
      dispatch(setTodoList(updatedTodoList));
      setTodo("");
      setEditIndex(null);
      dispatch( 
        notifyUser({ message: "Data Updated Successfully", type: "Sucess" })
      );
    } else {
      dispatch(setTodoList([...todoData, todo]));
      setTodo("");
      dispatch(
        notifyUser({ message: "Data Added Successfully", type: "success" })
      );
    }
  };

  return (
    <TodoContainer>
      <TodoText>Todo List</TodoText>
      <CustomTextField
        lable={"Add Your Todo"}
        type={"text"}
        value={todo}
        handleChange={handleTodo}
      />
      <TodoButton onClick={addTodo}>
        {editIndex !== null ? "Update" : "Add"}
      </TodoButton>
      <TodoListContainer>
        {todoData?.map((item, index) => (
          <TodoItemContainer key={index}>
            <TodoItem>{item}</TodoItem>

            <CustomIconButton
              sx={{ marginLeft: "auto" }}
              onClick={() => handleEdit(index)}
              disabled={editIndex !==null}
            >
              <EditButton />
            </CustomIconButton>

            <CustomIconButton onClick={() => handleDelete(index)}
              disabled={editIndex !==null}>
              <DeleteButton />
            </CustomIconButton>
          </TodoItemContainer>
        ))}
      </TodoListContainer>
    </TodoContainer>
  );
};

export default Todo;
