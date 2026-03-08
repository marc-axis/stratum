export default function TaskPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Task {params.id}</h1>
    </div>
  )
}
