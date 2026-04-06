import React from 'react';

const Table = ({ columns, data, keyField = 'id', renderRowActions }) => {
  if (!data || data.length === 0) {
    return (
      <div className="w-full text-center py-8 text-gray-500 border border-dashed border-gray-200 rounded-lg">
        No data available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
            {columns.map((col, idx) => (
              <th key={idx} className="px-4 py-3 font-medium whitespace-nowrap">
                {col.header}
              </th>
            ))}
            {renderRowActions && (
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 text-sm">
          {data.map((row) => (
            <tr key={row[keyField]} className="hover:bg-gray-50 transition-colors">
              {columns.map((col, idx) => (
                <td key={idx} className="px-4 py-3 text-gray-700 whitespace-nowrap">
                  {col.render ? col.render(row) : row[col.accessor]}
                </td>
              ))}
              {renderRowActions && (
                <td className="px-4 py-3 text-right">
                  {renderRowActions(row)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
