function Avatar({ firstName, lastName, size = 'md', color = 'blue' }) {
  const sizes = {
    sm: 'w-12 h-12 text-lg',
    md: 'w-16 h-16 text-xl'
  }

  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500'
  }

  const initials = `${firstName[0]}${lastName[0]}`

  return (
    <div className={`${sizes[size]} ${colors[color]} rounded-full text-white flex items-center justify-center font-bold`}>
      {initials}
    </div>
  )
}

export default Avatar
