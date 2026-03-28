import { NotebookIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const NotesNotFound = () => {
    return (
        <div className='flex flex-col items-center justify-center py-16 space-y-6
         text-center'>
            <div className='bg-secondary/10 rounded-full p-6'>
                <NotebookIcon />
            </div>
            <h3 className='text-2xl font-bold'>No Notes Found</h3>
            <p className='text-base-content/70'>
                Ready to organize your ideas? Create your first note to get started
            </p>
            <Link to='/create' className='btn btn-outline'>
                Create Your First Note
            </Link>
        </div>
    )
}

export default NotesNotFound