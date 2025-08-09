import { TextField } from "@mui/material";
import React from "react";

const CustomTextField = ({ lable, type, handleChange, value }) => {
  return (
    <TextField
      label={lable}
      variant="outlined"
      type={type}
      onChange={(event) => handleChange(event?.target?.value)}
      value={value}
      fullWidth
      sx={{
        "& .MuioutlinedInput-root": {
          borderRadius: "40px",
          backgroundColor: "#e8eff7",
          "&.Mui-focused .Muioutlined Input-notchedOutline": {
            borderColor: "#b0bec5", // Custom border color when input is focused
          },
        },
        "&.MuiInputLabel-root": {
          // Custom label color when focused
          "&.Mui-focused": {
            color: "#0047A1",
          },
        },
      }}
    ></TextField>

    
  );
};

export default CustomTextField;
