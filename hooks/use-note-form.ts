"use client"

import { useState, useCallback } from "react"

interface FormData {
  title: string
  content: string
  tags: string
}

export function useNoteForm() {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    content: "",
    tags: "",
  })
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const updateField = useCallback((field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }, [])

  const resetForm = useCallback(() => {
    setFormData({ title: "", content: "", tags: "" })
  }, [])

  const startCreating = useCallback(() => {
    resetForm()
    setIsCreating(true)
    setEditingId(null)
  }, [resetForm])

  const startEditing = useCallback((note: { id: string; title: string; content: string; tags: string[] }) => {
    setFormData({
      title: note.title,
      content: note.content,
      tags: note.tags.join(", "),
    })
    setEditingId(note.id)
    setIsCreating(false)
  }, [])

  const cancelEdit = useCallback(() => {
    resetForm()
    setIsCreating(false)
    setEditingId(null)
  }, [resetForm])

  const getProcessedFormData = useCallback(
    () => ({
      title: formData.title.trim(),
      content: formData.content.trim(),
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0),
    }),
    [formData],
  )

  return {
    formData,
    isCreating,
    editingId,
    updateField,
    resetForm,
    startCreating,
    startEditing,
    cancelEdit,
    getProcessedFormData,
    isFormValid: formData.title.trim().length > 0,
  }
}
