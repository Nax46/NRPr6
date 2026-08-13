import { useState } from 'react'
import LoginPanel from './components/LoginPanel'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleToggleAuth = () => {
    setIsLoggedIn(prev => !prev)
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between font-sans antialiased p-4 md:p-8">
      {/* Top Header */}
      <header className="max-w-4xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold text-xl shadow-lg shadow-purple-500/10">
            🔑
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Login / Logout Toggle</h1>
            <p className="text-xs text-slate-400">BCA Practical 06 • Conditional Rendering Demo</p>
          </div>
        </div>

        {/* Dynamic Status Header Badge */}
        <span
          className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all ${
            isLoggedIn
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
          }`}
        >
          Status: {isLoggedIn ? 'Authenticated' : 'Logged Out'}
        </span>
      </header>

      {/* Main Content Area rendering LoginPanel component */}
      <main className="max-w-md mx-auto w-full my-8 flex-1 flex flex-col justify-center">
        <LoginPanel
          isLoggedIn={isLoggedIn}
          onToggleAuth={handleToggleAuth}
        />
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto w-full pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        React JS Practical Lab • Practical 06 • BCA Coursework
      </footer>
    </div>
  )
}

export default App
