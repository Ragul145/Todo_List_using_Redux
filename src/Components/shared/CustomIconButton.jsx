import { IconButton } from '@mui/material'
import React from 'react'

const CustomIconButton = ({onClick,disabled,sx,children}) => {
  return (
    <IconButton onClick={onClick}
    disabled={disabled}
    sx={sx}
    >
      {children}
    </IconButton>
  )
}   

export default CustomIconButton