import  { useEffect, useState } from 'react'
import { NavBar } from '../../Styles/Navbar'
import { Typography } from '@mui/material'

const Navbar = () => {

    const [currentDateTime, setCurrentDateTime] = useState("");

    const updateDateTime = ()=>{
        setCurrentDateTime(new Date().toLocaleString())
    }

    useEffect(()=>{
        updateDateTime();
        const intervalId = setInterval(updateDateTime,1000);
        return ()=> clearInterval(intervalId)
    },[])
  return (
    <NavBar>
        <Typography variant='h5'>Todo List</Typography>
        <Typography varient = "h6">{currentDateTime}</Typography>
    </NavBar>
  )
}

export default Navbar