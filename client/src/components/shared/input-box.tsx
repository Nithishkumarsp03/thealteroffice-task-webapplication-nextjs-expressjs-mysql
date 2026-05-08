import React from 'react'

interface ModalInputProps {
    label?: string;
    placeholder?: string;
    type?: string;
    isRequired?: boolean;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ModalInput({ label, placeholder, type, isRequired, value, onChange }: ModalInputProps) {
  return (
    <div>
      <p className='mb-1'>{label} {isRequired && <span className='text-red-500'>*</span>}</p>
      <input 
        type={type || "text"}
        placeholder={placeholder}
        className="border border-gray-400 p-2 rounded w-full focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
        value={value}
        onChange={onChange}
      />
    </div>
  )
}
