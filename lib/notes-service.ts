// Firebase Firestore service for notes CRUD operations
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, Timestamp } from "firebase/firestore"
import { db } from "./firebase"

export interface Note {
  id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
  tags: string[]
}

const NOTES_COLLECTION = "notes"
const LOCAL_STORAGE_KEY = "notes-app-data"

const saveToLocalStorage = (notes: Note[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes))
  } catch (error) {
    console.error("Error saving to localStorage:", error)
  }
}

const getFromLocalStorage = (): Note[] => {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (data) {
      return JSON.parse(data).map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }))
    }
  } catch (error) {
    console.error("Error reading from localStorage:", error)
  }
  return []
}

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Create a new note
export const createNote = async (noteData: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
  const now = new Date()
  const newNote: Note = {
    id: generateId(),
    ...noteData,
    createdAt: now,
    updatedAt: now,
  }

  try {
    const docRef = await addDoc(collection(db, NOTES_COLLECTION), {
      ...noteData,
      createdAt: Timestamp.fromDate(now),
      updatedAt: Timestamp.fromDate(now),
    })
    return docRef.id
  } catch (error) {
    console.warn("Firebase unavailable, using localStorage:", error)
    const existingNotes = getFromLocalStorage()
    const updatedNotes = [newNote, ...existingNotes]
    saveToLocalStorage(updatedNotes)
    return newNote.id
  }
}

// Get all notes
export const getNotes = async (): Promise<Note[]> => {
  try {
    const q = query(collection(db, NOTES_COLLECTION), orderBy("updatedAt", "desc"))
    const querySnapshot = await getDocs(q)

    const firebaseNotes = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate(),
    })) as Note[]

    saveToLocalStorage(firebaseNotes)
    return firebaseNotes
  } catch (error) {
    console.warn("Firebase unavailable, using localStorage:", error)
    return getFromLocalStorage()
  }
}

// Update a note
export const updateNote = async (id: string, noteData: Partial<Omit<Note, "id" | "createdAt">>) => {
  try {
    const noteRef = doc(db, NOTES_COLLECTION, id)
    await updateDoc(noteRef, {
      ...noteData,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  } catch (error) {
    console.warn("Firebase unavailable, using localStorage:", error)
    const existingNotes = getFromLocalStorage()
    const updatedNotes = existingNotes.map((note) =>
      note.id === id ? { ...note, ...noteData, updatedAt: new Date() } : note,
    )
    saveToLocalStorage(updatedNotes)
  }
}

// Delete a note
export const deleteNote = async (id: string) => {
  try {
    await deleteDoc(doc(db, NOTES_COLLECTION, id))
  } catch (error) {
    console.warn("Firebase unavailable, using localStorage:", error)
    const existingNotes = getFromLocalStorage()
    const updatedNotes = existingNotes.filter((note) => note.id !== id)
    saveToLocalStorage(updatedNotes)
  }
}
