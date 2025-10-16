import React from 'react'

/**
 * Welcome component
 * Props:
 *  - name: string (student's name)
 *
 * Renders: "Welcome, <name>!"
 */
export default function Welcome({ name }) {
  const displayName = name && name.toString().trim() ? name : 'Student'
  return <h2>Welcome, {displayName}!</h2>
}
