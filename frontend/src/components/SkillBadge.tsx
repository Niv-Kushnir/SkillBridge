type SkillBadgeProps = {
  name: string
}

function SkillBadge({ name }: SkillBadgeProps) {
  return (
    <li className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-800">
      {name}
    </li>
  )
}

export default SkillBadge
