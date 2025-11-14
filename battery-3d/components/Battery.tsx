import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BatteryProps {
  chargeLevel: number;
}

export default function Battery({ chargeLevel }: BatteryProps) {
  const chargeRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<THREE.Group>(null);

  // Calculate color based on charge level
  const chargeColor = useMemo(() => {
    if (chargeLevel > 50) return '#10b981'; // green
    if (chargeLevel > 20) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  }, [chargeLevel]);

  // Calculate charge height (from -1.5 to 1.5)
  const chargeHeight = useMemo(() => {
    return (chargeLevel / 100) * 3;
  }, [chargeLevel]);

  useFrame((state) => {
    if (bodyRef.current) {
      // Subtle floating animation
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }

    if (chargeRef.current && chargeLevel > 0) {
      // Pulse effect for the charge
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
      chargeRef.current.scale.x = scale;
      chargeRef.current.scale.z = scale;
    }
  });

  return (
    <group ref={bodyRef}>
      {/* Battery Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 3, 1]} />
        <meshStandardMaterial
          color="#2a2a2a"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Battery Body Outline */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2, 3, 1)]} />
        <lineBasicMaterial color="#555555" linewidth={2} />
      </lineSegments>

      {/* Battery Terminal (Top) */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.3]} />
        <meshStandardMaterial
          color="#444444"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Inner Glass Container */}
      <mesh position={[0, 0, 0.52]}>
        <boxGeometry args={[1.8, 2.8, 0.02]} />
        <meshPhysicalMaterial
          color="#000000"
          transparent
          opacity={0.3}
          metalness={0.1}
          roughness={0.1}
        />
      </mesh>

      {/* Charge Level Indicator */}
      {chargeLevel > 0 && (
        <mesh
          ref={chargeRef}
          position={[0, -1.5 + chargeHeight / 2, 0.53]}
          castShadow
        >
          <boxGeometry args={[1.7, chargeHeight, 0.02]} />
          <meshStandardMaterial
            color={chargeColor}
            emissive={chargeColor}
            emissiveIntensity={0.5}
            metalness={0.3}
            roughness={0.3}
          />
        </mesh>
      )}

      {/* Charge Level Glow */}
      {chargeLevel > 0 && (
        <pointLight
          position={[0, -1.5 + chargeHeight / 2, 1]}
          color={chargeColor}
          intensity={chargeLevel / 50}
          distance={5}
        />
      )}

      {/* Percentage Text */}
      <mesh position={[0, 0, 0.54]}>
        <planeGeometry args={[1.5, 0.5]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Grid Lines (Background) */}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[0, -1.3 + i * 0.5, 0.51]}>
          <boxGeometry args={[1.7, 0.01, 0.01]} />
          <meshBasicMaterial color="#333333" transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Plus/Minus Symbols on Terminal */}
      <mesh position={[0, 1.85, 0.2]}>
        <boxGeometry args={[0.3, 0.05, 0.01]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 1.85, 0.2]}>
        <boxGeometry args={[0.05, 0.3, 0.01]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}
