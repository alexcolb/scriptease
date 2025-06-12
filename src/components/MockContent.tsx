import React from 'react';

interface MockContentProps {
  items: { id: number; name: string }[];
}

const MockContent: React.FC<MockContentProps> = ({ items }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-2">Fetched Items</h2>
      <ul className="list-disc list-inside">
        {items.map((item) => (
          <li key={item.id} className="text-gray-700">
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MockContent;
