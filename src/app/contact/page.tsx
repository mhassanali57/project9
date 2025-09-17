'use client'
import React, { useState } from 'react'

const Contact = () => {
  const [show, setShow] = useState(false)

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">📞 Contact Us</h1>
      <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
        <p className="text-lg mb-4">Need to reach us?</p>
        <button
          onClick={() => setShow(!show)}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
        >
          {show ? 'Hide Details' : 'Show Contact Info'}
        </button>

        {show && (
          <div className="mt-4 border border-purple-300 p-4 rounded bg-purple-50 text-left">
            <p><strong>Email:</strong> contact@myboxsite.com</p>
            <p><strong>Phone:</strong> +92 300 1234567</p>
            <p><strong>Location:</strong> Lalian, Pakistan</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Contact
