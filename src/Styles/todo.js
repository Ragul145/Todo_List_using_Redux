// src/Styles/todo.js
import { Box, Button, styled } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import EditIcon from "@mui/icons-material/Edit";

export const TodoContainer = styled(Box)({
  backgroundColor: "rgba(54, 82, 121, 0.8)",
  width: "450px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "20px",
  borderRadius: "8px",
  gap: "10px",
});

export const TodoText = styled(Box)({
  fontSize: "24px",
  fontWeight: "bold",
  color: "#FFF",
});

export const TodoButton = styled(Button)({
  backgroundColor: "#e8eff7",
  color: "#365279",
  padding: "5px",
  borderRadius: "68px",
  minWidth: "100px",
  fontSize: "14px",
  fontWeight: "bold",
  alignSelf: "end",
});

export const TodoListContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  maxHeight: "320px",
  gap: "10px",
  width: "100%",
  overflow: "auto",
  "::-webkit-scrollbar": {
    display: "none",
  },
});

export const TodoItemContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  backgroundColor: "#e8eff7",
  color: "#365279",
  fontFamily: "Roboto",
  gap: "14px",
  padding: "8px",
  borderRadius: "8px",
  transition: "all 0.3s ease-in-out",
});

export const TodoItem = styled(Box)({
  fontSize: "18px",
  fontWeight: "bold",
});

export const EditButton = styled(EditIcon)({
  cursor: "pointer",
  color: "#008000",
});

export const DeleteButton = styled(ClearIcon)({
  cursor: "pointer",
  color: "#ff0000",
});
