"use client"

import { useState, useEffect } from 'react'

export default function AdminPage() {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const storedMessages = JSON.parse(localStorage.getItem('portfolio-messages') || '[]')
    setMessages(storedMessages)
  }, [])

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Contact Messages</h1>
        
        {messages.length === 0 ? (
          <p className="text-muted-foreground">No messages yet.</p>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-lg">{msg.name}</h3>
                  <span className="text-sm text-muted-foreground">
                    {new Date(msg.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{msg.email}</p>
                <p className="text-foreground">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}