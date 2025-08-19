"use client"

import { useState, useEffect, useCallback } from "react"
import { type Note, createNote, getNotes, updateNote, deleteNote } from "@/lib/notes-service"

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [isOffline, setIsOffline] = useState(false)

  const loadNotes = useCallback(async () => {
    try {
      setLoading(true)
      const fetchedNotes = await getNotes()
      setNotes(fetchedNotes)
      setIsOffline(false)
    } catch (error) {
      console.error("Failed to load notes:", error)
      setIsOffline(true)
    } finally {
      setLoading(false)
    }
  }, [])

  const addNote = useCallback(
    async (noteData: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
      try {
        setSaving(true)
        await createNote(noteData)
        await loadNotes()
      } catch (error) {
        console.error("Failed to create note:", error)
        setIsOffline(true)
        await loadNotes()
      } finally {
        setSaving(false)
      }
    },
    [loadNotes],
  )

  const editNote = useCallback(
    async (id: string, noteData: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
      try {
        setSaving(true)
        await updateNote(id, noteData)
        await loadNotes()
      } catch (error) {
        console.error("Failed to update note:", error)
        setIsOffline(true)
        await loadNotes()
      } finally {
        setSaving(false)
      }
    },
    [loadNotes],
  )

  const removeNote = useCallback(
    async (id: string) => {
      try {
        await deleteNote(id)
        // Optimistic update
        setNotes((prev) => prev.filter((note) => note.id !== id))
      } catch (error) {
        console.error("Failed to delete note:", error)
        setIsOffline(true)
        await loadNotes()
      }
    },
    [loadNotes],
  )

  useEffect(() => {
    loadNotes()

    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [loadNotes])

  return {
    notes,
    loading,
    saving,
    isOffline,
    addNote,
    editNote,
    removeNote,
    refreshNotes: loadNotes,
  }
}
