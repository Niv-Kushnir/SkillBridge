import { useEffect } from 'react'
import SkillBadge from './components/SkillBadge.tsx'

function App() {
  useEffect(() => {
    async function checkHealth() {
      const response = await fetch('http://127.0.0.1:8000/health')
      const data = await response.json()
      console.log(data)
    }

    checkHealth()
  }, [])

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold text-red-600">SkillBridge</h1>
      <p className="mt-2 text-gray-600">
        Learn to build REST APIs through practical projects.
      </p>
      <ul className="mt-4 flex gap-2">
        <SkillBadge name="SQL" />
        <SkillBadge name="REST" />
        <SkillBadge name="Testing" />
      </ul>
    </main>
  )
}

export default App
