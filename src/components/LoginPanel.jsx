import { useState } from 'react'

function LoginPanel({ isLoggedIn, onToggleAuth }) {
  const [username, setUsername] = useState('Nax Chaudhary')
  const [password, setPassword] = useState('Nax1234')

  return (
    <div className="rounded-3xl bg-slate-800/80 border border-slate-700/60 p-8 shadow-2xl space-y-6 backdrop-blur-md">
      {/* Header Pill */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-mono border border-purple-500/20">
          <span className={`w-2 h-2 rounded-full ${isLoggedIn ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`}></span>
          &#123;isLoggedIn ? &lt;Dashboard /&gt; : &lt;LoginForm /&gt;&#125;
        </div>
      </div>

      {/* Conditional View Rendering */}
      {isLoggedIn ? (
        /* Logged-In User Dashboard State */
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500 mx-auto flex items-center justify-center text-2xl shadow-xl">
            👤
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">Welcome, {username}!</h2>
          </div>

          {/* Account Details */}
          <div className="grid grid-cols-2 gap-3 text-xs p-4 rounded-2xl bg-slate-900/80 border border-slate-700">
            <div>
              <span className="text-slate-400 block text-[10px]">ENROLLMENT NO</span>
              <span className="font-mono text-emerald-400 font-medium">24032211016</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">SESSION STATUS</span>
              <span className="text-purple-300 font-medium">Logged In</span>
            </div>
          </div>

          <button
            onClick={onToggleAuth}
            className="w-full py-3.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-sm font-bold transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>🚪</span> Log Out
          </button>
        </div>
      ) : (
        /* Logged-Out Login State */
        <div className="space-y-6 animate-fadeIn">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-bold text-white">Sign In to Practical</h2>
            <p className="text-xs text-slate-400">Enter demo student credentials</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Student Name / Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-sm focus:outline-none focus:border-purple-500 font-mono"
                placeholder="Enter student name..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-sm focus:outline-none focus:border-purple-500 font-mono"
                placeholder="Enter password..."
              />
            </div>
          </div>

          <button
            onClick={onToggleAuth}
            className="w-full py-3.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold shadow-lg shadow-purple-600/20 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>🔒</span> Log In
          </button>
        </div>
      )}
    </div>
  )
}

export default LoginPanel
