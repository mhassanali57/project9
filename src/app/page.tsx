'use client'
import React, { useState } from 'react'

const Home = () => {
  const [show, setShow] = useState(false)

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">🏠 Home Page</h1>
      <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
        <p className="text-lg mb-4">Welcome to our stylish Next.js website!</p>
        <button
          onClick={() => setShow(!show)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          {show ? 'Hide Details' : 'Show Details'}
        </button>

        {show && (
          <div className="mt-4 border border-blue-300 p-4 rounded bg-blue-50 text-left">
            <p><strong>Framework:</strong> Next.js 15</p>
            <p><strong>Styling:</strong> Tailwind CSS</p>
            <p><strong>Language:</strong> TypeScript</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
