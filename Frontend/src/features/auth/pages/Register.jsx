import React, { useState } from 'react'
import FormGroup from '../components/FormGroup'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router'

const Register = () => {
    
    const { loading, handleRegister} = useAuth()

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function handleSubmit(e) {
    e.preventDefault()
    try {
      await handleRegister({username, email, password})
      navigate("/")
    } catch (error) {
      console.error("Login failed:", error)
    }
   }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
      
      {/* Card */}
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl">
        
        {/* Title */}
        <h2 className="text-3xl font-semibold text-white text-center mb-6">
          Create Account 🚀
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name */}
          <FormGroup
            label="Username"
            type="text"
            name="name"
            placeholder="Your username"
            value={username}
            onChange={(e)=> setUsername(e.target.value)}
          />

          {/* Email */}
          <FormGroup
            label="Email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
          />

          {/* Password */}
          <FormGroup
            label="Password"
            type="password"
            name="password"
            placeholder="••••••••"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium text-white"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-blue-400 hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  )
}

export default Register