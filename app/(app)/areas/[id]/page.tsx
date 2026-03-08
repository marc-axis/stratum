export default function AreaPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Area {params.id}</h1>
    </div>
  )
}
