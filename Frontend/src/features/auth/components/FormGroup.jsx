import React from 'react'

const FormGroup = ({ label, type, placeholder, value, name, onChange }) => {
  return (
    <div className="space-y-2">
      
      <label className="text-sm text-gray-300">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full px-5 py-3 bg-white/10 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
      />

    </div>
  )
}

export default FormGroup