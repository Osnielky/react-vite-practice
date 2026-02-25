//import { useState } from 'react'
import Post from './components/Post'
import './App.css'

function App() {


  return (
    <>
      <Post
        title="My First Post"
        body="This is the body of my first post."
        author="John Doe"
        date="2024-06-15"
        tags={['react', 'vite', 'javascript']}
      />
    </>
  )
}

export default App
