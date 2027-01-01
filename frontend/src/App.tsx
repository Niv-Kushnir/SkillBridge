import BackendStatus from './features/health/BackendStatus.tsx'
import SkillBadge from './features/skills/SkillBadge.tsx'

function App() {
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
      <BackendStatus />
    </main>
  )
}

export default App
