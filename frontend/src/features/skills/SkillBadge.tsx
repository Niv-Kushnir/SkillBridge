import { useState } from 'react'

type SkillBadgeProps = {
  name: string
}

function SkillBadge({ name }: SkillBadgeProps) {
  const [isSelected, setIsSelected] = useState(false)

  const colors = isSelected
    ? 'bg-indigo-600 text-white'
    : 'bg-indigo-100 text-indigo-800'

  return (
    <li>
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={() => setIsSelected(!isSelected)}
        className={`cursor-pointer rounded-full px-3 py-1 text-sm ${colors}`}
      >
        {name}
      </button>
    </li>
  )
}

export default SkillBadge
