import React from 'react'
import { Link } from 'react-router-dom'


function Navbar(){
    return(
        <nav className="bg-blue-400 text-2xl p-4 text-black">
            <h1 className="text-2xl font-bold">Student Management System</h1>
            <div className='flex space-x-4'>
                <Link to="/register" className="hover:underline">Register</Link>
                <Link to="/login" className="hover:underline">Login</Link>
            </div>
        </nav>
        
    )
}

export default Navbar