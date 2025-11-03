function InfoField({ icon: IconComponent, label, value, size = 'md' }) {
  const sizes = {
    sm: {
      container: 'p-3',
      icon: 'w-4 h-4',
      label: 'text-xs mb-0.5',
      value: 'text-xs'
    },
    md: {
      container: 'p-4',
      icon: 'w-5 h-5',
      label: 'text-xs mb-1 uppercase',
      value: 'text-sm'
    }
  }

  const sizeClasses = sizes[size]

  return (
    <div className={`bg-gray-50 dark:bg-gray-700/50 rounded-lg ${sizeClasses.container}`}>
      <div className="flex items-start gap-3">
        <IconComponent className={`${sizeClasses.icon} text-gray-400 dark:text-gray-500 mt-0.5`} />
        <div className="flex-1 min-w-0">
          <label className={`${sizeClasses.label} font-medium text-gray-500 dark:text-gray-400 block`}>
            {label}
          </label>
          <p className={`${sizeClasses.value} text-gray-900 dark:text-white truncate`}>
            {value}
          </p>
        </div>
      </div>
    </div>
  )
}

export default InfoField
