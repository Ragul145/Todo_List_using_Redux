import React from 'react'
import { MainContainer } from '../../Styles/Common'
import Navbar from './Navbar'
import Todo from './Todo'
import Footer from './Footer'
import { useSelector } from 'react-redux'
import SnackBar from '../shared/Snackbar'

const Root = () => {
  const snackBar = useSelector((state)=>state?.todo?.snackbar)
  return (
    <MainContainer>
        < Navbar />
        <Todo />
        <Footer />
        {snackBar && <SnackBar/>}
    </MainContainer>
  )
}

export default Root