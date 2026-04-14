interface ChartWrapperProps {
  title: string
  children: React.ReactNode
  className?: string
}

export function ChartWrapper({ title, children, className = '' }: ChartWrapperProps) {
  return (
    <div className={`bg-white rounded-2xl shadow-md p-6 ${className}`}>
      <h3 className="text-lg font-serif font-semibold text-olympic-dark mb-5 border-b border-gray-100 pb-3">
        {title}
      </h3>
      <div className="w-full overflow-x-auto">{children}</div>
    </div>
  )
}
