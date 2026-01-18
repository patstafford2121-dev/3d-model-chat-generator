# 3D Model Chat Generator

A chat-based interface for generating and visualizing simple 3D models. Perfect for illustrating ideas and concepts alongside the "Book" project.

## Features

- 💬 **Chat Interface**: Natural language input to describe 3D models
- 🎨 **Multiple Shapes**: Support for cubes, spheres, pyramids, cylinders, houses, and trees
- 🌈 **Color Customization**: Specify colors like "red cube" or "blue sphere"
- 🔄 **Auto-Rotation**: Models automatically rotate for better visualization
- 📱 **Responsive Design**: Split-screen layout with chat and 3D viewport

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. Type a description in the chat input (e.g., "create a blue sphere")
2. The model will appear in the 3D viewport
3. Models automatically rotate for viewing from all angles
4. Use the "Reset View" button to reset the camera position

### Supported Commands

- **Basic Shapes**: cube, box, sphere, ball, pyramid, cone, cylinder, tube
- **Complex Objects**: house, building, tree
- **Colors**: red, blue, green (e.g., "red cube", "green sphere")

## Technologies

- React 18
- Three.js (3D rendering)
- Vite (build tool)
- Lucide React (icons)

## Project Structure

```
3d-model-chat-generator/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## Future Enhancements

- Export models to common 3D formats (OBJ, STL, GLTF)
- Save/load model configurations
- More complex shape combinations
- Advanced lighting and materials
- Camera controls (zoom, pan, rotate)
- Model scaling and positioning

## License

MIT
