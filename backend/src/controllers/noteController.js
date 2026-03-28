const Note = require('../models/Note.js')

const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({createdAt: -1})
        res.status(200).json(notes)
    } catch (error) {
        console.log('Error in getting all note', error)
        res.status(500).json({
            message: 'Server Error'
        })
    }
}
const getNotebyId = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id)
        if(!note) return res.status(404).json({message: 'Note not Found'})
        res.status(200).json(note)
    } catch (error) {
         console.log('Error in getting all note by Id', error)
        res.status(500).json({
            message: 'Server Error'
        })
    }
}
const createNote = async (req, res) => {
    try {
        const {title, content} = req.body
        const createNewNote = new Note({title, content})
        const savedNote = await createNewNote.save()
        res.status(201).json(savedNote)
    } catch (error) {
         console.log('Error in creating note', error)
        res.status(500).json({
            message: 'Server Error'
        })
    }
}
const updateNote = async (req, res) => {
    try {
        const {title, content} = req.body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true})
        if(!updatedNote) return res.status(404).json({message:'Note not Found'})
        res.status(200).json({message: 'Note Updated Successfully'}) 

    } catch (error) {
 console.log('Error in updating  note', error)
        res.status(500).json({
            message: 'Server Error'
        })
    }
}
const deleteNote = async (req, res) => {
    try {
        const {title, content}  = req.body
        const deletedNote = await Note.findByIdAndDelete(req.params.id, {title, content})
        if(!deletedNote)  return res.status(404).json({message:'Note not Found'})
        res.status(200).json({message: 'Note Deleted Successfully'})
    } catch (error) {
 console.log('Error in deleting note', error)
        res.status(500).json({
            message: 'Server Error'
        })
    }
}

module.exports = {
    getAllNotes, getNotebyId, createNote, updateNote, deleteNote
}