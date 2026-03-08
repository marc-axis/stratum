export default function EpicPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Epic {params.id}</h1>
    </div>
  )
}
