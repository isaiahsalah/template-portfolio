import React from 'react'

const Footer = () => {
    return (
        <div className=' flex p-4 md:p-8'>
            <div className='container text-secondary mx-auto text-xs text-center'>
                <p>&copy; {new Date().getFullYear()} Natalia Durán — Portfolio</p>
            </div>
        </div>
    )
}

export default Footer