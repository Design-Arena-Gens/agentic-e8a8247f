'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useState } from 'react';
import Battery from '@/components/Battery';

export default function Home() {
  const [chargeLevel, setChargeLevel] = useState(75);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          3D Battery Component
        </h1>

        <div className="bg-gray-800 rounded-xl shadow-2xl p-6 mb-6">
          <div className="h-[500px] rounded-lg overflow-hidden bg-gray-900">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 8]} />
              <OrbitControls
                enablePan={false}
                minDistance={5}
                maxDistance={15}
                autoRotate
                autoRotateSpeed={1}
              />
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <directionalLight position={[-10, -10, -5]} intensity={0.3} />
              <Battery chargeLevel={chargeLevel} />
            </Canvas>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <label className="text-white text-lg font-semibold">
              Charge Level: {chargeLevel}%
            </label>
            <span className={`px-4 py-2 rounded-full text-sm font-bold ${
              chargeLevel > 50 ? 'bg-green-500 text-white' :
              chargeLevel > 20 ? 'bg-yellow-500 text-gray-900' :
              'bg-red-500 text-white'
            }`}>
              {chargeLevel > 20 ? '⚡ Charged' : '⚠️ Low'}
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={chargeLevel}
            onChange={(e) => setChargeLevel(Number(e.target.value))}
            className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />

          <div className="flex justify-between text-gray-400 text-sm mt-2">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Use mouse to rotate • Scroll to zoom
        </div>
      </div>
    </main>
  );
}
