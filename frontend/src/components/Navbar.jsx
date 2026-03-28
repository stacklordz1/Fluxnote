import React from 'react'
import { Link } from 'react-router-dom'
import {PlusIcon} from 'lucide-react'
import toast from 'react-hot-toast'

const Navbar = () => {
  return (
    <nav className='bg-base-300 border-b border-base-content/10'>
      <div className='max-w-6xl mx-auto p-4'>
        <div className='flex items-center justify-around'>
          <h1 className='text-3xl font-bold tracking-tight font-mono'>QuickNote</h1>
          <div className='flex items-center gap-4'>
            <Link to='/create' className='btn btn-outline btn-secondary'>
            <PlusIcon/>
            <span>New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar 