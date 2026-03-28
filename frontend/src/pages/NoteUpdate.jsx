import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../lib/axios'
import toast from 'react-hot-toast'
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react'

const Note = () => {
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const navigate = useNavigate()
  const { id } = useParams()
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await api.get(`/notes/${id}`)
        setNote(response.data)
      } catch (error) {
        console.log('Error in fetching note', error)
        toast.error('Failed to fetch note')
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id])

  if (loading) {
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='animate-spin size-10' />
      </div>
    )
  }

  const handleDelete = async () => {
    if (!window.confirm('Do you want to delete this note?')) return;
    try {
      await api.delete(`/notes/${id}`)
      toast.success('note deleted successfully')
      navigate('/')
    } catch (error) {
      toast.error('failed to delete this note')
      console.log('Error on handleDelte', error);
    }
  }
  const handleSave = async () => {
    if(!note.title.trim() || !note.content.trim()){
      toast.error('Please add a title and content')
      return;
    }
    setSaving(true)
    try {
      await api.put(`/notes/${id}`, note)
      toast.success('Note Updated Succesfully')
      navigate('/')
    } catch (error) {
       toast.error('failed to Update this note')
      console.log('Error on handlSave', error);
    }
    finally{
      setSaving(false)
    }
  }
  return (
    <div className='min-h-screen bg-base-200 flex items-center justify-center'>
      <div className='container mx-auto px-4 py-8 '>
        <div className="max-w-2xl mx-auto">
          <div className='flex items-center justify-between mb-6'>
            <Link to='/' className='btn btn-ghost btn-outline'>
              <ArrowLeftIcon className='h-5 w-5' />
              Back to Notes
            </Link>
            <button onClick={handleDelete} className='btn btn-error btn-outline'>
              <Trash2Icon className='h-5 w-5' />
              Delete Note
            </button>
          </div>
          <div className="card bg-base-100" >
            <div className="card-body">
              {/* Title */}
              <div className="form-control flex flex-col gap-6">
                <label className="label">
                  <span className="label-text text-secondary font-semibold">
                    Title:
                  </span>
                </label>

                <input
                  type="text"
                  placeholder="Note title"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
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
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                  className="textarea textarea-bordered h-36 w-full
                   focus:textarea-secondary transition duration-300 capitalize"
                />
              </div>

              {/* Button */}
              <div className="card-actions justify-end pt-4">
                <button
                  type="submit"
                  className={`btn btn-secondary px-6 `}
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? 'Saving...' : 'Save Changes '}
                </button>
              </div>



            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Note