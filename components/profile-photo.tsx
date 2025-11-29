"use client"

import { useEffect, useState } from "react"

export function ProfilePhoto() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute -top-16 -right-16 w-64 h-64 bg-primary/8 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-accent/8 rounded-full blur-3xl"></div>

      {/* Main circular photo container */}
      <div
        className={`relative w-full h-full rounded-full overflow-hidden transition-all duration-1000 transform ${
          isLoaded ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/10 p-1 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 rounded-full flex items-center justify-center">
            <img
              src="/Rohit.png"
              alt="Professional profile photo - Rohit Mane"
              className="w-full h-full object-cover rounded-full"
            />

            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Hover glow effect */}
        <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-accent/5 blur-xl pointer-events-none"></div>
      </div>

      <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full shadow-lg font-semibold text-sm whitespace-nowrap flex items-center gap-2">
        <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
        Available for work
      </div>
    </div>
  )
}
