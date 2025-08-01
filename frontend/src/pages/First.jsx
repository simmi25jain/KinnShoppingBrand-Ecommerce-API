import React from 'react'
import Navbar from '../components/Navbar'
import TopBar from '../components/TopBar'
import { Outlet } from 'react-router-dom'

function First() {
    return (
        <>
            <TopBar />
            <Navbar />
            <Outlet />

        </>
    )
}

export default First