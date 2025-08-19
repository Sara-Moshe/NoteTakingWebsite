"use client"

import { useState, useMemo } from "react"
import type { Note } from "@/lib/notes-service"

export function useSearch(notes: Note[]) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredNotes = useMemo(() => {
    if (!searchTerm.trim()) return notes

    const term = searchTerm.toLowerCase()
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(term) ||
        note.content.toLowerCase().includes(term) ||
        note.tags.some((tag) => tag.toLowerCase().includes(term)),
    )
  }, [notes, searchTerm])

  return {
    searchTerm,
    setSearchTerm,
    filteredNotes,
  }
}
