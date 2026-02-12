type Column<T> = {
  header: string
  accessor: keyof T
}

type Props<T> = {
  data: T[]
  columns: Column<T>[]
}

export default function DataTable<T extends { id: number }>({
  data,
  columns
}: Props<T>) {
  return (
    <div className="rounded-xl border overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            {columns.map((col) => (
              <th key={String(col.accessor)} className="p-3 text-left">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="border-t">
              {columns.map((col) => (
                <td key={String(col.accessor)} className="p-3">
                  {String(row[col.accessor])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
