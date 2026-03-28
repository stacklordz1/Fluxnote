import React, { useEffect, useState, useRef } from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios'
import toast from 'react-hot-toast'
import NoteCard from '../components/NoteCard'
import api from '../lib/axios'
import NotesNotFound from '../components/NotesNotFound'

const Home = () => {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  const fetched = useRef(false) //  prevents double fetch

  useEffect(() => {
    if (fetched.current) return

    const fetchNotes = async () => {
      try {
        console.log("Fetching notes...") // debug
        const response = await api.get('/notes')
        setNotes(response.data)
      } catch (error) {
        console.log('Error fetching the notes', error)
        toast.error('Failed to load notes')
      } finally {
        setLoading(false)
      }
    }

    fetchNotes()
    fetched.current = true
  }, [])

  return (
    <div className='min-h-screen'>
      <Navbar />

      <div className='max-w-6xl mx-auto p-4 mt-6'>
        {loading && (
          <div className='text-center text-secondary text-2xl py-10 font-semibold'>
            Loading notes...
          </div>
        )}

        {!loading && notes.length === 0 && <NotesNotFound/>}

        {notes.length > 0 && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map(note => (
              <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home