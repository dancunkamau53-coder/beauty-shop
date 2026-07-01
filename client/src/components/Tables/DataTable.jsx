import React from 'react'

export default function DataTable({ columns, data, isLoading = false }) {
  if (isLoading) {
    return <div className="table-loading">Loading...</div>
  }

  if (!data || data.length === 0) {
    return <div className="table-empty">No data available</div>
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
