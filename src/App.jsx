import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Send, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

// Enhanced 3D Models with better materials and details
function DetailedCube({ color = '#00a8ff', position = [0, 0, 0] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial 
        color={color} 
        metalness={0.7}
        roughness={0.2}
        envMapIntensity={1}
      />
    </mesh>
  );
}

function DetailedSphere({ color = '#ff6b6b', position = [0, 0, 0] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial 
        color={color} 
        metalness={0.5}
        roughness={0.3}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

function DetailedPyramid({ color = '#ffd93d', position = [0, 0, 0] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <coneGeometry args={[1.5, 3, 4]} />
      <meshStandardMaterial 
        color={color}
        metalness={0.6}
        roughness={0.4}
      />
    </mesh>
  );
}

function Sword({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[0.2, 3, 0.05]} />
        <meshStandardMaterial 
          color="#c0c0c0" 
          metalness={0.95}
          roughness={0.1}
          envMapIntensity={2}
        />
      </mesh>
      <mesh position={[0, 2.5, 0]} rotation={[0, 0, 0]} castShadow>
        <coneGeometry args={[0.1, 0.5, 3]} />
        <meshStandardMaterial 
          color="#e0e0e0" 
          metalness={0.98}
          roughness={0.05}
        />
      </mesh>
      <mesh position={[0, -0.5, 0]} castShadow>
        <boxGeometry args={[1.5, 0.1, 0.2]} />
        <meshStandardMaterial 
          color="#8b7355" 
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, -1.2, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 1.2, 16]} />
        <meshStandardMaterial 
          color="#4a3728" 
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[0, -1.9, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial 
          color="#8b7355" 
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function DetailedHouse({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 2, 2.5]} />
        <meshStandardMaterial color="#d4a574" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.75, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2, 1.5, 4]} />
        <meshStandardMaterial color="#8b4513" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.3, 1.26]} castShadow>
        <boxGeometry args={[0.7, 1.4, 0.05]} />
        <meshStandardMaterial color="#4a3728" />
      </mesh>
      <mesh position={[-0.8, 0.3, 1.26]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshStandardMaterial color="#87ceeb" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.8, 0.3, 1.26]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshStandardMaterial color="#87ceeb" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function DetailedTree({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.35, 2.5, 16]} />
        <meshStandardMaterial color="#5d4037" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[1.5, 2, 8]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.3, 0]} castShadow>
        <coneGeometry args={[1.2, 1.8, 8]} />
        <meshStandardMaterial color="#388e3c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 3, 0]} castShadow>
        <coneGeometry args={[0.8, 1.5, 8]} />
        <meshStandardMaterial color="#43a047" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Crystal({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <octahedronGeometry args={[1.5, 0]} />
        <meshPhysicalMaterial 
          color="#9c27b0"
          metalness={0.1}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
          envMapIntensity={2}
        />
      </mesh>
    </group>
  );
}

function Scene({ modelType, color }) {
  const groupRef = useRef();
  
  React.useEffect(() => {
    const interval = setInterval(() => {
      if (groupRef.current) {
        groupRef.current.rotation.y += 0.01;
      }
    }, 16);
    return () => clearInterval(interval);
  }, []);

  return (
    <group ref={groupRef}>
      {modelType === 'cube' && <DetailedCube color={color} />}
      {modelType === 'sphere' && <DetailedSphere color={color} />}
      {modelType === 'pyramid' && <DetailedPyramid color={color} />}
      {modelType === 'sword' && <Sword />}
      {modelType === 'house' && <DetailedHouse />}
      {modelType === 'tree' && <DetailedTree />}
      {modelType === 'crystal' && <Crystal />}
    </group>
  );
}

const AppAdvanced = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to the Advanced 3D Model Generator! I can create detailed models like swords, crystals, houses, trees, and more. Try asking for metallic sword or glowing crystal!' }
  ]);
  const [input, setInput] = useState('');
  const [currentModel, setCurrentModel] = useState({ type: null, color: '#00a8ff' });
  const [enableEffects, setEnableEffects] = useState(true);

  const parseModelFromText = (text) => {
    const lowerText = text.toLowerCase();
    
    let color = '#00a8ff';
    if (lowerText.includes('red')) color = '#ff0000';
    else if (lowerText.includes('blue')) color = '#0000ff';
    else if (lowerText.includes('green')) color = '#00ff00';
    else if (lowerText.includes('purple')) color = '#9c27b0';
    else if (lowerText.includes('gold')) color = '#ffd700';
    else if (lowerText.includes('silver')) color = '#c0c0c0';
    
    if (lowerText.includes('sword') || lowerText.includes('blade')) {
      return { type: 'sword', color, name: 'Detailed Sword' };
    } else if (lowerText.includes('crystal') || lowerText.includes('gem')) {
      return { type: 'crystal', color, name: 'Glowing Crystal' };
    } else if (lowerText.includes('cube') || lowerText.includes('box')) {
      return { type: 'cube', color, name: 'Metallic Cube' };
    } else if (lowerText.includes('sphere') || lowerText.includes('ball')) {
      return { type: 'sphere', color, name: 'Polished Sphere' };
    } else if (lowerText.includes('pyramid')) {
      return { type: 'pyramid', color, name: 'Pyramid' };
    } else if (lowerText.includes('house') || lowerText.includes('building')) {
      return { type: 'house', color, name: 'Detailed House' };
    } else if (lowerText.includes('tree')) {
      return { type: 'tree', color, name: 'Detailed Tree' };
    }
    
    return { type: 'cube', color, name: 'Default Cube' };
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);

    const modelData = parseModelFromText(input);
    setCurrentModel(modelData);

    const assistantMessage = {
      role: 'assistant',
      content: `Created a ${modelData.name}! This model features advanced materials with metallic reflections and realistic lighting. Try: sword, crystal, red sphere, gold cube, house, or tree.`
    };

    setMessages(prev => [...prev, assistantMessage]);
    setInput('');
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ width: '45%', display: 'flex', flexDirection: 'column', background: 'rgba(17, 24, 39, 0.95)', backdropFilter: 'blur(10px)' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Sparkles size={32} color="#ffd700" />
            <div>
              <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', margin: 0 }}>
                Advanced 3D Generator
              </h1>
              <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '4px' }}>
                Powered by React Three Fiber
              </p>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          <AnimatePresence>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  marginBottom: '16px'
                }}
              >
                <div
                  style={{
                    maxWidth: '80%',
                    borderRadius: '12px',
                    padding: '16px',
                    background: msg.role === 'user' 
                      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      : 'rgba(31, 41, 55, 0.8)',
                    color: 'white',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                >
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div style={{ padding: '24px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <button
              onClick={() => setEnableEffects(!enableEffects)}
              style={{
                background: enableEffects ? '#10b981' : '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px'
              }}
            >
              <Zap size={14} />
              Effects {enableEffects ? 'ON' : 'OFF'}
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Try: create a sword or gold crystal..."
              style={{
                flex: 1,
                background: 'rgba(31, 41, 55, 0.5)',
                color: 'white',
                borderRadius: '12px',
                padding: '14px 18px',
                border: '1px solid rgba(255,255,255,0.1)',
                outline: 'none',
                fontSize: '16px'
              }}
            />
            <button
              onClick={handleSend}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '12px',
                padding: '14px 24px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
              }}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative' }}>
        <div style={{ 
          position: 'absolute', 
          top: '24px', 
          left: '24px', 
          right: '24px',
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(10px)',
            padding: '12px 20px',
            borderRadius: '12px',
            color: 'white',
            fontWeight: '600'
          }}>
            {currentModel.type ? currentModel.name : 'Waiting for model...'}
          </div>
          
          <button
            onClick={() => setCurrentModel({ type: null, color: '#00a8ff' })}
            style={{
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <RotateCcw size={18} />
            Reset
          </button>
        </div>

        <Canvas shadows camera={{ position: [5, 3, 5], fov: 50 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <directionalLight 
              position={[10, 10, 5]} 
              intensity={1.5} 
              castShadow
              shadow-mapSize={[2048, 2048]}
            />
            <pointLight position={[-10, -10, -5]} intensity={0.5} color="#667eea" />
            <Environment preset="sunset" />
            {currentModel.type && (
              <Scene modelType={currentModel.type} color={currentModel.color} />
            )}
            <ContactShadows 
              position={[0, -2, 0]} 
              opacity={0.5} 
              scale={10} 
              blur={2}
              far={4}
            />
            <OrbitControls 
              enablePan={false}
              minDistance={3}
              maxDistance={15}
            />
            {enableEffects && (
              <EffectComposer>
                <Bloom 
                  intensity={0.5} 
                  luminanceThreshold={0.9} 
                  luminanceSmoothing={0.9}
                />
              </EffectComposer>
            )}
          </Suspense>
        </Canvas>
        
        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '24px',
          right: '24px',
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(10px)',
          padding: '16px',
          borderRadius: '12px',
          color: '#9ca3af',
          fontSize: '14px'
        }}>
          <p style={{ margin: 0 }}>
            Pro Tips: Drag to rotate, Scroll to zoom, Try sword, crystal, house, tree
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppAdvanced;
