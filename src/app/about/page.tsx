'use client'
import React, { useState } from 'react'

const About = () => {
  const [show, setShow] = useState(false)

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">📘 About Us</h1>
      <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
        <p className="text-lg mb-4">Want to know more about us?</p>
        <button
          onClick={() => setShow(!show)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          {show ? 'Hide Details' : 'Show Details'}
        </button>

        {show && (
          <div className="mt-4 border border-green-300 p-4 rounded bg-green-50 text-left">
            <p><strong>Team:</strong> Passionate web developers</p>
            <p><strong>Focus:</strong> Clean UI and performance</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default About
