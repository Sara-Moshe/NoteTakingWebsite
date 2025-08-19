# React Notes App

A modern, responsive note-taking application built with React.js and Firebase, featuring full CRUD operations, offline support, and real-time synchronization.

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, and Delete notes
- **Real-time Search**: Instant search functionality across all notes
- **Tag System**: Organize notes with custom tags
- **Offline Support**: Works offline with automatic sync when connection is restored
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Cloud Storage**: Firebase Firestore integration for persistent data storage
- **Modern UI**: Clean, accessible interface with dark/light mode support

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with shadcn/ui components
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

### Backend
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth (configured)
- **Storage**: Local Storage (fallback for offline mode)

### Development Tools
- **Build Tool**: Next.js with Turbopack
- **Type Checking**: TypeScript
- **Linting**: ESLint
- **Package Manager**: npm/yarn

## 📁 Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout with font configuration
│   ├── page.tsx            # Main notes application component
│   └── globals.css         # Global styles and Tailwind configuration
├── components/
│   ├── ui/                 # shadcn/ui components (Button, Card, Input, etc.)
│   └── theme-provider.tsx  # Theme context provider
├── hooks/
│   ├── use-notes.ts        # Custom hook for notes CRUD operations
│   ├── use-note-form.ts    # Custom hook for form state management
│   ├── use-search.ts       # Custom hook for search functionality
│   ├── use-mobile.tsx      # Mobile detection hook
│   └── use-toast.ts        # Toast notification hook
├── lib/
│   ├── firebase.ts         # Firebase configuration and initialization
│   ├── notes-service.ts    # Notes service with offline support
│   └── utils.ts            # Utility functions (cn, etc.)
└── README.md              # Project documentation
\`\`\`

## 🔧 Key Functions and Classes

### Custom Hooks

#### `useNotes()` - Notes Management Hook
\`\`\`typescript
// Main hook for managing notes state and operations
const { notes, loading, saving, isOffline, addNote, editNote, removeNote } = useNotes()
\`\`\`
- **State Management**: Manages notes array, loading states, and offline status
- **CRUD Operations**: Provides functions for all note operations
- **Error Handling**: Automatic fallback to localStorage on Firebase errors

#### `useNoteForm()` - Form State Management Hook
\`\`\`typescript
// Hook for managing note creation/editing form state
const { formData, isCreating, editingId, updateField, startCreating, startEditing, cancelEdit } = useNoteForm()
\`\`\`
- **Form Validation**: Real-time validation for required fields
- **State Management**: Handles create/edit modes and form data
- **Data Processing**: Processes tags and sanitizes input

#### `useSearch()` - Search Functionality Hook
\`\`\`typescript
// Hook for filtering notes based on search criteria
const { searchTerm, setSearchTerm, filteredNotes } = useSearch(notes)
\`\`\`
- **Real-time Filtering**: Instant search across title, content, and tags
- **Performance Optimized**: Uses useMemo for efficient filtering

### Service Layer

#### `NotesService` Class
\`\`\`typescript
class NotesService {
  async getAllNotes(): Promise<Note[]>
  async createNote(noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<Note>
  async updateNote(id: string, noteData: Partial<Note>): Promise<Note>
  async deleteNote(id: string): Promise<void>
}
\`\`\`
- **Firebase Integration**: Direct Firestore operations
- **Offline Support**: Automatic fallback to localStorage
- **Error Handling**: Comprehensive error management and retry logic

### Data Models

#### `Note` Interface
\`\`\`typescript
interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}
\`\`\`

## 🚀 Modern React.js Features Used

### ES6+ Features
- **Arrow Functions**: Consistent use throughout the application
- **Destructuring**: Object and array destructuring for clean code
- **Template Literals**: String interpolation and multi-line strings
- **Async/Await**: Modern asynchronous programming
- **Spread Operator**: Object and array spreading
- **Optional Chaining**: Safe property access
- **Modules**: ES6 import/export syntax

### React Hooks
- **useState**: Component state management
- **useEffect**: Side effects and lifecycle management
- **useCallback**: Function memoization for performance
- **useMemo**: Value memoization for expensive calculations
- **Custom Hooks**: Reusable stateful logic

### State Management Patterns
- **Local State**: useState for component-specific state
- **Custom Hooks**: Shared state logic across components
- **Context Pattern**: Theme and global state management
- **Optimistic Updates**: Immediate UI updates with error rollback

### Performance Optimizations
- **Memoization**: useCallback and useMemo for preventing unnecessary re-renders
- **Lazy Loading**: Dynamic imports for code splitting
- **Debouncing**: Search input optimization
- **Virtual Scrolling**: Efficient rendering of large note lists

## 🔥 Firebase Configuration

The app uses Firebase for backend services:

\`\`\`typescript
const firebaseConfig = {
  apiKey: "AIzaSyAgR0e1OMlz05MMfNTDVdQN8kLwzp-gLVQ",
  authDomain: "notesara-82a51.firebaseapp.com",
  projectId: "notesara-82a51",
  storageBucket: "notesara-82a51.firebasestorage.app",
  messagingSenderId: "931033850307",
  appId: "1:931033850307:web:99f78c1cfd69fea5ac1d76"
}
\`\`\`

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**: 
  - `xs`: 475px+ (extra small phones)
  - `sm`: 640px+ (small tablets)
  - `md`: 768px+ (tablets)
  - `lg`: 1024px+ (laptops)
  - `xl`: 1280px+ (desktops)
  - `2xl`: 1536px+ (large desktops)

## 🎨 UI Components

Built with shadcn/ui components:
- **Button**: Interactive buttons with variants
- **Card**: Content containers with headers and bodies
- **Input**: Form input fields
- **Textarea**: Multi-line text input
- **Badge**: Tag display components
- **Icons**: Lucide React icon library

## 🔄 Offline Support

- **Automatic Detection**: Detects network connectivity
- **Local Storage Fallback**: Saves data locally when offline
- **Sync on Reconnect**: Automatically syncs when connection is restored
- **Visual Indicators**: Shows online/offline status to users

## 🚀 Getting Started

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Configure Firebase**: Update Firebase config in `lib/firebase.ts`
4. **Run development server**: `npm run dev`
5. **Open**: Navigate to `http://localhost:3000`

## 📝 Usage

1. **Create Notes**: Click "New Note" to create a new note
2. **Edit Notes**: Click the edit icon on any note card
3. **Delete Notes**: Click the trash icon to delete notes
4. **Search**: Use the search bar to find specific notes
5. **Tags**: Add comma-separated tags to organize notes
6. **Offline Mode**: App works offline and syncs when reconnected

## 🔧 API Design

The application follows RESTful principles with a service layer pattern:

- **GET** `/notes` - Retrieve all notes
- **POST** `/notes` - Create a new note
- **PUT** `/notes/:id` - Update an existing note
- **DELETE** `/notes/:id` - Delete a note

All operations are handled through the `NotesService` class with proper error handling and offline support.
