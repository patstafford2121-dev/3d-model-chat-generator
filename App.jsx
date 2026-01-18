import React, { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw } from 'lucide-react';
import * as THREE from 'three';

const App = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I can help you create simple 3D models. Try asking me to create shapes like cubes, spheres, pyramids, or combinations of these.' }
  ]);
  const [input, setInput] = useState('');
  const [currentModel, setCurrentModel] = useState(null);
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const modelGroupRef = useRef(null);

  // Initialize Three.js scene
  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a2e);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(400, 400);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    const animate = () => {
      requestAnimationFrame(animate);
      if (modelGroup.children.length > 0) {
        modelGroup.rotation.y += 0.01;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  const createModel = (description) => {
    if (!modelGroupRef.current) return;

    // Clear existing models
    while (modelGroupRef.current.children.length > 0) {
      modelGroupRef.current.remove(modelGroupRef.current.children[0]);
    }

    const lowerDesc = description.toLowerCase();
    
    // Parse the description and create models
    if (lowerDesc.includes('cube') || lowerDesc.includes('box')) {
      const geometry = new THREE.BoxGeometry(2, 2, 2);
      const material = new THREE.MeshPhongMaterial({ 
        color: lowerDesc.includes('red') ? 0xff0000 : 
               lowerDesc.includes('blue') ? 0x0000ff :
               lowerDesc.includes('green') ? 0x00ff00 : 0x00a8ff 
      });
      const cube = new THREE.Mesh(geometry, material);
      modelGroupRef.current.add(cube);
      return 'cube';
    }
    
    if (lowerDesc.includes('sphere') || lowerDesc.includes('ball')) {
      const geometry = new THREE.SphereGeometry(1.5, 32, 32);
      const material = new THREE.MeshPhongMaterial({ 
        color: lowerDesc.includes('red') ? 0xff0000 : 
               lowerDesc.includes('blue') ? 0x0000ff :
               lowerDesc.includes('green') ? 0x00ff00 : 0xff6b6b 
      });
      const sphere = new THREE.Mesh(geometry, material);
      modelGroupRef.current.add(sphere);
      return 'sphere';
    }
    
    if (lowerDesc.includes('pyramid') || lowerDesc.includes('cone')) {
      const geometry = new THREE.ConeGeometry(1.5, 3, 4);
      const material = new THREE.MeshPhongMaterial({ 
        color: lowerDesc.includes('red') ? 0xff0000 : 
               lowerDesc.includes('blue') ? 0x0000ff :
               lowerDesc.includes('green') ? 0x00ff00 : 0xffd93d 
      });
      const pyramid = new THREE.Mesh(geometry, material);
      modelGroupRef.current.add(pyramid);
      return 'pyramid';
    }
    
    if (lowerDesc.includes('cylinder') || lowerDesc.includes('tube')) {
      const geometry = new THREE.CylinderGeometry(1, 1, 3, 32);
      const material = new THREE.MeshPhongMaterial({ 
        color: lowerDesc.includes('red') ? 0xff0000 : 
               lowerDesc.includes('blue') ? 0x0000ff :
               lowerDesc.includes('green') ? 0x00ff00 : 0x6bcf7f 
      });
      const cylinder = new THREE.Mesh(geometry, material);
      modelGroupRef.current.add(cylinder);
      return 'cylinder';
    }
    
    if (lowerDesc.includes('house') || lowerDesc.includes('building')) {
      // Create a simple house with cube base and pyramid roof
      const baseGeometry = new THREE.BoxGeometry(2, 2, 2);
      const baseMaterial = new THREE.MeshPhongMaterial({ color: 0xd4a574 });
      const base = new THREE.Mesh(baseGeometry, baseMaterial);
      base.position.y = -0.5;
      
      const roofGeometry = new THREE.ConeGeometry(1.7, 1.5, 4);
      const roofMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
      const roof = new THREE.Mesh(roofGeometry, roofMaterial);
      roof.position.y = 1.25;
      roof.rotation.y = Math.PI / 4;
      
      modelGroupRef.current.add(base);
      modelGroupRef.current.add(roof);
      return 'house';
    }
    
    if (lowerDesc.includes('tree')) {
      const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 8);
      const trunkMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
      trunk.position.y = -0.5;
      
      const leavesGeometry = new THREE.SphereGeometry(1.2, 16, 16);
      const leavesMaterial = new THREE.MeshPhongMaterial({ color: 0x228b22 });
      const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
      leaves.position.y = 1;
      
      modelGroupRef.current.add(trunk);
      modelGroupRef.current.add(leaves);
      return 'tree';
    }

    // Default to a colorful cube if nothing matches
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const material = new THREE.MeshPhongMaterial({ color: 0x00a8ff });
    const cube = new THREE.Mesh(geometry, material);
    modelGroupRef.current.add(cube);
    return 'default shape';
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);

    const modelType = createModel(input);
    setCurrentModel(input);

    const assistantMessage = {
      role: 'assistant',
      content: `I've created a ${modelType} based on your description. You can see it rotating in the viewport. Try asking for: cubes, spheres, pyramids, cylinders, houses, or trees. You can also specify colors like "red cube" or "blue sphere"!`
    };

    setMessages(prev => [...prev, assistantMessage]);
    setInput('');
  };

  const resetView = () => {
    if (cameraRef.current) {
      cameraRef.current.position.set(0, 0, 5);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'linear-gradient(to bottom right, #111827, #1f2937)' }}>
      {/* Chat Panel */}
      <div style={{ width: '50%', display: 'flex', flexDirection: 'column', background: '#111827', borderRight: '1px solid #374151' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #374151' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', margin: 0 }}>3D Model Generator</h1>
          <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '4px' }}>Describe a shape and I'll create it</p>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                marginBottom: '16px'
              }}
            >
              <div
                style={{
                  maxWidth: '80%',
                  borderRadius: '8px',
                  padding: '16px',
                  background: msg.role === 'user' ? '#2563eb' : '#1f2937',
                  color: msg.role === 'user' ? 'white' : '#e5e7eb'
                }}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '24px', borderTop: '1px solid #374151' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Describe a 3D model..."
              style={{
                flex: 1,
                background: '#1f2937',
                color: 'white',
                borderRadius: '8px',
                padding: '12px 16px',
                border: 'none',
                outline: 'none',
                fontSize: '16px'
              }}
            />
            <button
              onClick={handleSend}
              style={{
                background: '#2563eb',
                color: 'white',
                borderRadius: '8px',
                padding: '12px 24px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Viewport Panel */}
      <div style={{ width: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
        <div style={{ background: '#1f2937', borderRadius: '8px', padding: '24px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
          <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: 'white', margin: 0 }}>
              {currentModel || 'Awaiting model...'}
            </h2>
            <button
              onClick={resetView}
              style={{
                background: '#374151',
                color: 'white',
                borderRadius: '8px',
                padding: '8px 16px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <RotateCcw size={16} />
              Reset View
            </button>
          </div>
          
          <div 
            ref={mountRef}
            style={{ borderRadius: '8px', overflow: 'hidden' }}
          />
          
          <div style={{ marginTop: '16px', color: '#9ca3af', fontSize: '14px' }}>
            <p>💡 Try: "blue cube", "red sphere", "green pyramid", "house", "tree"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
