"use client";

import { useState } from 'react';

export default function PerpetualsDashboard() {
  const [positionSize, setPositionSize] = useState('');

  const handleOpenPosition = () => {
    alert(`Opening position of size ${positionSize} (demo)`);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border rounded-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Advanced Perpetuals</h1>

      <div className="space-y-4">
        <input type="text" value={positionSize} onChange={(e) => setPositionSize(e.target.value)} className="w-full p-4 border rounded-2xl" placeholder="Position Size" />
        <button onClick={handleOpenPosition} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-lg font-semibold">
          Open Position
        </button>
      </div>
    </div>
  );
}