import { useState, useEffect } from 'react'

function App() {
  const [cpuLoad, setCpuLoad] = useState(0)
  const [temp, setTemp] = useState(35)
  const [history, setHistory] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate data
      const newLoad = Math.floor(Math.random() * 100)
      // Temp correlates slightly with load
      const newTemp = 35 + Math.floor(Math.random() * 20) + (newLoad * 0.3)
      
      setCpuLoad(newLoad)
      setTemp(Math.round(newTemp))
      
      setHistory(prev => {
        const newHist = [...prev, { load: newLoad, temp: newTemp, time: new Date().toLocaleTimeString() }]
        return newHist.slice(-10) // Keep last 10 points
      })
    }, 2000) // Update every 2s
    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (val, type) => {
    if (type === 'load') {
      if (val < 50) return 'text-emerald-400'
      if (val < 80) return 'text-yellow-400'
      return 'text-rose-500'
    }
    if (type === 'temp') {
      if (val < 60) return 'text-emerald-400'
      if (val < 80) return 'text-yellow-400'
      return 'text-rose-500'
    }
    return 'text-white'
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 font-sans selection:bg-indigo-500 selection:text-white">
      <header className="mb-10 text-center">
        <div className="inline-block p-2 rounded-2xl bg-slate-800 border border-slate-700 mb-4 shadow-xl">
            <span className="text-xs font-mono text-slate-400 tracking-widest uppercase px-2">System Simulation</span>
        </div>
        <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-sm">
          Mac mini M4
        </h1>
        <p className="text-slate-400 mt-3 text-lg font-light">Dashboard Monitor</p>
      </header>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* CPU Load Card */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-slate-700/50 relative overflow-hidden group hover:border-indigo-500/50 transition-colors duration-300">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>
          <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-1">CPU Load</h2>
          <div className="flex items-baseline gap-3 mt-2">
            <span className={`text-7xl font-black tracking-tighter ${getStatusColor(cpuLoad, 'load')} transition-colors duration-500`}>
              {cpuLoad}%
            </span>
          </div>
          <div className="w-full bg-slate-700/50 h-3 rounded-full mt-6 overflow-hidden">
            <div 
              className={`h-full transition-all duration-700 ease-out ${cpuLoad > 80 ? 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.6)]' : cpuLoad > 50 ? 'bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]' : 'bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.5)]'}`} 
              style={{ width: `${cpuLoad}%` }}
            />
          </div>
          <div className="mt-4 flex justify-between text-xs text-slate-500 font-mono">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Temperature Card */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-slate-700/50 relative overflow-hidden group hover:border-rose-500/50 transition-colors duration-300">
           <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
          </div>
          <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-1">Temperature</h2>
          <div className="flex items-baseline gap-3 mt-2">
            <span className={`text-7xl font-black tracking-tighter ${getStatusColor(temp, 'temp')} transition-colors duration-500`}>
              {Math.round(temp)}°C
            </span>
          </div>
           <div className="w-full bg-slate-700/50 h-3 rounded-full mt-6 overflow-hidden">
            <div 
              className={`h-full transition-all duration-700 ease-out ${temp > 80 ? 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.6)]' : temp > 60 ? 'bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]' : 'bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.5)]'}`} 
              style={{ width: `${Math.min((temp / 100) * 100, 100)}%` }}
            />
          </div>
           <div className="mt-4 flex justify-between text-xs text-slate-500 font-mono">
            <span>0°C</span>
            <span>50°C</span>
            <span>100°C</span>
          </div>
        </div>
      </div>

      {/* History Grid */}
      <div className="max-w-5xl mx-auto mt-8 bg-slate-800/30 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-slate-700/30">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6 pl-2">Live Metrics Log</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {history.slice().reverse().map((entry, i) => (
                <div key={i} className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/50 flex flex-col items-center justify-between">
                    <span className="text-xs text-slate-500 font-mono mb-2">{entry.time}</span>
                    <div className="flex w-full justify-between items-end">
                        <div className="flex flex-col">
                             <span className="text-xs text-slate-400">Load</span>
                             <span className={`text-lg font-bold ${getStatusColor(entry.load, 'load')}`}>{entry.load}%</span>
                        </div>
                         <div className="flex flex-col items-end">
                             <span className="text-xs text-slate-400">Temp</span>
                             <span className={`text-lg font-bold ${getStatusColor(entry.temp, 'temp')}`}>{Math.round(entry.temp)}°</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default App
