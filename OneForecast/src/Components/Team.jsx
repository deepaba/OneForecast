

const Team = ({detail}) => {
  return (
    <div className="flex flex-col items-center p-4">
        <img src={detail.source} alt="Team Member" className="w-3/4 max-h-48 rounded-md" />
        <span className="mt-2 text-lg font-semibold">{detail.name}</span>
        <span className="text-sm text-gray-600">{detail.role}</span>
    </div>
  )
}

export default Team