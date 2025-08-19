"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit, Plus, Search, Save, X, Loader2, Wifi, WifiOff } from "lucide-react"
import { useNotes } from "@/hooks/use-notes"
import { useNoteForm } from "@/hooks/use-note-form"
import { useSearch } from "@/hooks/use-search"

export default function NotesApp() {
  const { notes, loading, saving, isOffline, addNote, editNote, removeNote } = useNotes()
  const {
    formData,
    isCreating,
    editingId,
    updateField,
    startCreating,
    startEditing,
    cancelEdit,
    getProcessedFormData,
    isFormValid,
  } = useNoteForm()
  const { searchTerm, setSearchTerm, filteredNotes } = useSearch(notes)

  const handleCreateNote = async () => {
    if (!isFormValid) return
    await addNote(getProcessedFormData())
    cancelEdit()
  }

  const handleUpdateNote = async () => {
    if (!isFormValid || !editingId) return
    await editNote(editingId, getProcessedFormData())
    cancelEdit()
  }

  const handleDeleteNote = async (id: string) => {
    try {
      await removeNote(id)
      // Remove from local state immediately for better UX
      // setNotes((prev) => prev.filter((note) => note.id !== id))
    } catch (error) {
      console.error("Failed to delete note:", error)
      // setIsOffline(true)
      // // Reload notes if delete failed
      // await loadNotes()
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your notes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">My Notes</h1>
            <div className="flex items-center gap-2">
              {isOffline ? (
                <div className="flex items-center gap-2 text-orange-600 bg-orange-50 dark:bg-orange-950 px-3 py-1 rounded-full text-sm">
                  <WifiOff className="h-4 w-4" />
                  <span className="hidden sm:inline">Offline Mode</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-green-600 bg-green-50 dark:bg-green-950 px-3 py-1 rounded-full text-sm">
                  <Wifi className="h-4 w-4" />
                  <span className="hidden sm:inline">Online</span>
                </div>
              )}
            </div>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground">
            Create, organize, and manage your notes with Firebase cloud storage
            {isOffline && " (Currently working offline - changes saved locally)"}
          </p>
        </div>

        {/* Search and Create Button */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10 sm:h-9"
            />
          </div>
          <Button
            onClick={startCreating}
            disabled={isCreating || editingId !== null || saving}
            className="flex items-center justify-center gap-2 h-10 sm:h-9 sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            <span className="sm:inline">New Note</span>
          </Button>
        </div>

        {/* Create/Edit Form */}
        {(isCreating || editingId) && (
          <Card className="mb-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg sm:text-xl">{isCreating ? "Create New Note" : "Edit Note"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Note title..."
                value={formData.title}
                onChange={(e) => updateField("title", e.target.value)}
                disabled={saving}
                className="text-base"
              />
              <Textarea
                placeholder="Write your note content here..."
                value={formData.content}
                onChange={(e) => updateField("content", e.target.value)}
                rows={4}
                className="text-base resize-none sm:rows-6"
                disabled={saving}
              />
              <Input
                placeholder="Tags (comma-separated)..."
                value={formData.tags}
                onChange={(e) => updateField("tags", e.target.value)}
                disabled={saving}
                className="text-base"
              />
              {/* Form buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
                <Button
                  onClick={isCreating ? handleCreateNote : handleUpdateNote}
                  disabled={!isFormValid || saving}
                  className="flex items-center justify-center gap-2 h-10 sm:h-9"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {saving ? "Saving..." : isCreating ? "Create Note" : "Update Note"}
                </Button>
                <Button
                  variant="outline"
                  onClick={cancelEdit}
                  disabled={saving}
                  className="flex items-center justify-center gap-2 bg-transparent h-10 sm:h-9"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notes Grid */}
        {filteredNotes.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8 sm:py-12">
              <p className="text-muted-foreground text-base sm:text-lg px-4">
                {searchTerm
                  ? "No notes found matching your search."
                  : "No notes yet. Create your first note to get started!"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:gap-4 lg:gap-5 auto-rows-fr grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
            {filteredNotes.map((note) => (
              <Card key={note.id} className="hover:shadow-md transition-shadow flex flex-col h-full min-h-[200px]">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base sm:text-lg line-clamp-2 flex-1 min-w-0 break-words pr-1">
                      {note.title}
                    </CardTitle>
                    <div className="flex gap-1 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => startEditing(note)}
                        disabled={isCreating || editingId !== null || saving}
                        className="h-8 w-8 p-0 sm:h-7 sm:w-7"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteNote(note.id)}
                        disabled={isCreating || editingId !== null || saving}
                        className="h-8 w-8 p-0 sm:h-7 sm:w-7 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 flex-1 flex flex-col">
                  {note.content && (
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed break-words flex-1">
                      {note.content}
                    </p>
                  )}

                  {note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-auto">
                      {note.tags.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-xs px-2 py-1 max-w-20 sm:max-w-24 truncate"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground pt-2 border-t space-y-1 mt-auto">
                    <p>Created: {note.createdAt.toLocaleDateString()}</p>
                    {note.updatedAt.getTime() !== note.createdAt.getTime() && (
                      <p>Updated: {note.updatedAt.toLocaleDateString()}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-muted-foreground">
          {notes.length > 0 && (
            <p>
              {filteredNotes.length} of {notes.length} notes
              {searchTerm && " matching your search"}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
