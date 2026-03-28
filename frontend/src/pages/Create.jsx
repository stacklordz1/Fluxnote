import axios from 'axios'
import { ArrowLeftIcon } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import api from '../lib/axios'

const Create = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [Loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      toast.error('All fields are required')
      return
    }

    setLoading(true)

    try {
      await api.post('/notes', { title, content })
      toast.success('Note Created Successfully ')
      navigate('/')
    } catch (error) {
      console.log('Error creating note', error)
      toast.error('Failed to create note')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      
      <div className="w-full max-w-2xl px-4">
        
        {/* Back Button */}
        <Link to={'/'} className="btn btn-outline btn-secondary mb-6 gap-2">
          <ArrowLeftIcon size={18} />
          Back to Notes
        </Link>

        {/* Card */}
        <div className="card bg-base-100 shadow-2xl border border-secondary/30">
          
          <div className="card-body">
            
            <h2 className="card-title text-3xl font-bold text-secondary mb-6">
               Create New Note
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Title */}
              <div className="form-control flex flex-col gap-6">
                <label className="label">
                  <span className="label-text text-secondary font-semibold">
                    Title:
                  </span>
                </label>

                <input
                  type="text"
                  placeholder="Enter a title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input input-bordered focus:input-secondary transition duration-300 capitalize"
                />
              </div>

              {/* Content */}
              <div className="form-control flex flex-col gap-6 mt-6">
                <label className="label">
                  <span className="label-text text-secondary font-semibold">
                    Content:
                  </span>
                </label>

                <textarea
                  placeholder="Write something amazing..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="textarea textarea-bordered h-36 w-full
                   focus:textarea-secondary transition duration-300 capitalize"
                />
              </div>

              {/* Button */}
              <div className="card-actions justify-end pt-4">
                <button
                  type="submit"
                  className={`btn btn-secondary px-6 `}
                  disabled={Loading}
                >
                  {Loading ? 'Creating...' : 'Create Note '}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Create