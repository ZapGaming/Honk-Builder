import React, { useState, useRef, useEffect } from 'react';
import { LevelData, GenericObject, OBJECT_TYPES } from '../../types';
import { createObject } from '../../utils/helpers';
import { 
  ZoomIn, 
  ZoomOut, 
  Grid3X3,
  Zap,
  Snowflake,
  ArrowUp,
  Ghost,
  Triangle,
  Cloud,
  Box,
  Magnet,
  Palette,
  ArrowRightLeft,
  Music,
  Flame,
  Skull,
  Flower,
  Signpost,
  Anchor,
  Circle,
  Square,
  Star,
  Egg,
  Wind
} from 'lucide-react';

interface GameCanvasProps {
  levelData: LevelData;
  onUpdateObject: (obj: GenericObject) => void;
  onAddObject: (obj: GenericObject) => void;
  onDeleteObject: (id: string) => void;
  onUpdateLevel: (data: Partial<LevelData>) => void;
  selectedObjectId: string | null;
  onSelectObject: (id: string | null) => void;
  activeTool: 'select' | 'pan' | 'place';
  activeObjectType: string | null;
}

export default function GameCanvas({
  levelData,
  onUpdateObject,
  onAddObject,
  onDeleteObject,
  onUpdateLevel,
  selectedObjectId,
  onSelectObject,
  activeTool,
  activeObjectType
}: GameCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [objectDrag, setObjectDrag] = useState<{id: string, startX: number, startY: number, mouseX: number, mouseY: number} | null>(null);
  const [snapGrid, setSnapGrid] = useState(false);
  const GRID_SIZE = 32;

  // Handle wheel zoom/pan
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      setZoom(z => Math.min(Math.max(z * delta, 0.1), 5));
    } else {
      setPan(p => ({ x: p.x - e.deltaX, y: p.y - e.deltaY }));
    }
  };

  // Convert screen coordinates to world coordinates
  const screenToWorld = (screenX: number, screenY: number) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (screenX - rect.left - pan.x) / zoom;
    const y = (screenY - rect.top - pan.y) / zoom;
    return { x, y };
  };

  const snap = (val: number) => {
    if (!snapGrid) return Math.round(val);
    return Math.round(val / GRID_SIZE) * GRID_SIZE;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (activeTool === 'pan' || (activeTool === 'select' && e.button === 1)) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      return;
    }

    if (activeTool === 'place' && activeObjectType) {
      const { x, y } = screenToWorld(e.clientX, e.clientY);
      const newObj = createObject(activeObjectType, snap(x), snap(y));
      onAddObject(newObj);
      onSelectObject(newObj.id);
      return;
    }

    // Deselect if clicking empty space
    if (activeTool === 'select') {
      onSelectObject(null);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }

    if (objectDrag) {
      const { x, y } = screenToWorld(e.clientX, e.clientY);
      const deltaX = x - screenToWorld(objectDrag.mouseX, objectDrag.mouseY).x;
      const deltaY = y - screenToWorld(objectDrag.mouseX, objectDrag.mouseY).y;
      
      if (objectDrag.id === '__START__') {
        onUpdateLevel({
          birdStartX: snap(objectDrag.startX + deltaX),
          birdStartY: snap(objectDrag.startY + deltaY)
        });
      } else if (objectDrag.id === '__FINISH__') {
        onUpdateLevel({
          finishLineX: snap(objectDrag.startX + deltaX)
        });
      } else {
        const obj = levelData.genericObjects.find(o => o.id === objectDrag.id);
        if (obj) {
          onUpdateObject({
            ...obj,
            x: snap(objectDrag.startX + deltaX),
            y: snap(objectDrag.startY + deltaY)
          });
        }
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setObjectDrag(null);
  };

  const handleStartMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeTool === 'select') {
      setObjectDrag({
        id: '__START__',
        startX: levelData.birdStartX,
        startY: levelData.birdStartY,
        mouseX: e.clientX,
        mouseY: e.clientY
      });
    }
  };

  const handleFinishMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeTool === 'select') {
      setObjectDrag({
        id: '__FINISH__',
        startX: levelData.finishLineX,
        startY: 0,
        mouseX: e.clientX,
        mouseY: e.clientY
      });
    }
  };

  const handleObjectMouseDown = (e: React.MouseEvent, obj: GenericObject) => {
    e.stopPropagation();
    if (activeTool === 'select') {
      onSelectObject(obj.id);
      setObjectDrag({
        id: obj.id,
        startX: obj.x,
        startY: obj.y,
        mouseX: e.clientX,
        mouseY: e.clientY
      });
    }
  };

  const getObjectIcon = (type: string, color: string) => {
    const props = { size: 20, color: '#fff', strokeWidth: 2 };
    switch (type) {
      case 'speedRing': return <Zap {...props} />;
      case 'iceBlock': return <Snowflake {...props} />;
      case 'animatedBounceBlock': 
      case 'bounceBlock':
      case 'bounceBlockA':
      case 'bounceBlockB':
      case 'bounceBlockD':
        return <ArrowUp {...props} />;
      case 'Spikes': return <Triangle {...props} fill={color} />;
      case 'antiGravityApple': return <Ghost {...props} />;
      case 'cloud1':
      case 'cloud2': return <Cloud {...props} fill="white" color="#ccc" />;
      case 'glueBlock': return <Box {...props} />;
      case 'lightWeight': return <Box {...props} />; 
      case 'heavyWeight': return <Anchor {...props} />;
      case 'groundJuice': return <Magnet {...props} />;
      case 'colorTile': 
      case 'colorBlock': return <Palette {...props} />;
      case 'teleporter': return <ArrowRightLeft {...props} />;
      case 'musicBlock': return <Music {...props} />;
      case 'fireball': 
      case 'decorativeFire': return <Flame {...props} />;
      case 'oxskull': return <Skull {...props} />;
      case 'flower1':
      case 'tulip2a':
      case 'tulip2b': return <Flower {...props} />;
      case 'signPostUp':
      case 'signPostRight':
      case 'signPostDown':
      case 'signPostLeft': return <Signpost {...props} />;
      case 'speedTrigger': return <Zap {...props} />;
      case 'gradientTrigger': return <Palette {...props} />;
      case 'objectSpawnTrigger': return <Box {...props} />;
      case 'tinyMushroom':
      case 'bigMushroom': return <Circle {...props} />;
      case 'ghostEgg': return <Egg {...props} />;
      case 'invincibilityStar':
      case 'invulnerabilityStar': return <Star {...props} fill={color} />;
      case 'thwomp':
      case 'thwompPipe': return <Square {...props} fill={color} />;
      case 'PipeTip':
      case 'PipeBody': return <Box {...props} />;
      case 'sandBlock':
      case 'glassBlock':
      case 'graniteBlock':
      case 'plank':
      case 'steelBar': return <Box {...props} />;
      case 'floorGrass':
      case 'floorDirt':
      case 'rock1':
      case 'rock2': return <Box {...props} />;
      case 'tree': return <Cloud {...props} />; // Placeholder
      default: return <Box {...props} />;
    }
  };

  // Render object based on type
  const renderObject = (obj: GenericObject) => {
    const isSelected = selectedObjectId === obj.id;
    const def = OBJECT_TYPES.find(t => t.type === obj.type);
    const color = obj.color || def?.color || '#ccc';
    
    const style: React.CSSProperties = {
      position: 'absolute',
      left: obj.x,
      top: obj.y,
      transform: `translate(-50%, -50%) rotate(${obj.a || 0}rad) scale(${obj.s || 1})`,
      width: obj.w || 32,
      height: obj.h || 32,
      backgroundColor: color,
      border: isSelected ? '2px solid white' : '1px solid rgba(0,0,0,0.2)',
      boxShadow: isSelected ? '0 0 0 2px #3b82f6' : 'none',
      cursor: activeTool === 'select' ? 'move' : 'default',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0.9,
      zIndex: isSelected ? 10 : 1,
      borderRadius: obj.type === 'speedRing' || obj.type === 'teleporter' ? '50%' : '4px',
    };

    // Specific rendering shapes overrides
    if (obj.type === 'Spikes') {
      return (
        <div 
          key={obj.id} 
          style={{...style, backgroundColor: 'transparent', border: 'none', boxShadow: 'none'}}
          onMouseDown={(e) => handleObjectMouseDown(e, obj)}
        >
          <div style={{
             width: 0, 
             height: 0, 
             borderLeft: '16px solid transparent',
             borderRight: '16px solid transparent',
             borderBottom: `32px solid ${isSelected ? '#3b82f6' : color}`,
             filter: isSelected ? 'drop-shadow(0 0 2px white)' : 'none'
          }} />
        </div>
      );
    }

    return (
      <div 
        key={obj.id} 
        style={style}
        onMouseDown={(e) => handleObjectMouseDown(e, obj)}
        title={`${obj.type} (${Math.round(obj.x)}, ${Math.round(obj.y)})`}
      >
        {getObjectIcon(obj.type, color)}
      </div>
    );
  };

  return (
    <div className="flex-1 relative overflow-hidden bg-neutral-900 h-full select-none">
      {/* Toolbar Overlay */}
      <div className="absolute top-4 left-4 z-20 bg-neutral-800 rounded-lg shadow-lg p-2 flex gap-2 border border-neutral-700">
        <div className="text-xs text-neutral-400 px-2 py-1 border-r border-neutral-700 mr-1 flex items-center">
          Zoom: {Math.round(zoom * 100)}%
        </div>
        <button 
          className="p-2 hover:bg-neutral-700 rounded text-neutral-300"
          onClick={() => setZoom(z => z * 0.9)}
          title="Zoom Out"
        >
          <ZoomOut size={16} />
        </button>
        <button 
          className="p-2 hover:bg-neutral-700 rounded text-neutral-300"
          onClick={() => setZoom(z => z * 1.1)}
          title="Zoom In"
        >
          <ZoomIn size={16} />
        </button>
        <button 
          className="p-2 hover:bg-neutral-700 rounded text-neutral-300"
          onClick={() => setZoom(1)}
          title="Reset Zoom"
        >
          <Grid3X3 size={16} />
        </button>
        <div className="w-px bg-neutral-700 mx-1" />
        <button 
          className={`p-2 rounded text-neutral-300 ${snapGrid ? 'bg-blue-600 text-white' : 'hover:bg-neutral-700'}`}
          onClick={() => setSnapGrid(!snapGrid)}
          title="Toggle Grid Snap (32px)"
        >
          <Grid3X3 size={16} />
        </button>
      </div>

      {/* Canvas Area */}
      <div 
        ref={canvasRef}
        className="w-full h-full"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          cursor: activeTool === 'pan' || isDragging ? 'grabbing' : activeTool === 'place' ? 'crosshair' : 'default'
        }}
      >
        <div 
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
            width: '100%',
            height: '100%',
            position: 'relative'
          }}
        >
          {/* Background Gradient */}
          <div 
            style={{
              position: 'absolute',
              top: -5000,
              left: -5000,
              width: 20000,
              height: 20000,
              background: `linear-gradient(to bottom, ${levelData.gradientTopColor}, ${levelData.gradientBottomColor})`,
              opacity: 0.6,
              pointerEvents: 'none'
            }} 
          />

          {/* Grid Dots (Better Visuals) */}
          <div 
            style={{
              position: 'absolute',
              top: -5000,
              left: -5000,
              width: 20000,
              height: 20000,
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
              backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
              pointerEvents: 'none',
              opacity: snapGrid ? 0.8 : 0.4
            }} 
          />
          
          {/* Major Grid Lines */}
          <div 
            style={{
              position: 'absolute',
              top: -5000,
              left: -5000,
              width: 20000,
              height: 20000,
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: `${GRID_SIZE * 8}px ${GRID_SIZE * 8}px`,
              pointerEvents: 'none',
              opacity: 0.5
            }} 
          />

          {/* Origin Marker */}
          <div className="absolute left-0 top-0 w-4 h-4 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
          <div className="absolute left-0 top-0 w-[1px] h-[2000px] bg-red-500/30 pointer-events-none" />
          <div className="absolute left-0 top-0 h-[1px] w-[2000px] bg-red-500/30 pointer-events-none" />

          {/* Start Position (Goose) */}
          <div 
            className={`absolute w-12 h-12 flex items-center justify-center ${activeTool === 'select' ? 'cursor-move' : 'pointer-events-none'}`}
            style={{ left: levelData.birdStartX, top: levelData.birdStartY, transform: 'translate(-50%, -50%)' }}
            onMouseDown={handleStartMouseDown}
            title="Start Position (Goose)"
          >
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Crown */}
              <path d="M16 12L12 4L20 8L24 2L28 8L36 4L32 12H16Z" fill="#FCD34D" stroke="#000" strokeWidth="2"/>
              {/* Body */}
              <path d="M24 14C24 14 20 14 20 22C20 30 12 30 12 38C12 42 16 44 24 44C32 44 36 40 36 34V22C36 14 32 14 24 14Z" fill="#2DD4BF" stroke="#000" strokeWidth="2"/>
              {/* Beak */}
              <path d="M36 24L44 26L36 28V24Z" fill="#F97316" stroke="#000" strokeWidth="2"/>
              {/* Eye */}
              <circle cx="28" cy="20" r="2" fill="black"/>
              {/* Trident */}
              <path d="M4 34H44" stroke="#FCD34D" strokeWidth="4"/>
              <path d="M38 34V30M42 34V30M44 34V30" stroke="#FCD34D" strokeWidth="2"/>
            </svg>
          </div>

          {/* Finish Line */}
          <div 
            className={`absolute w-2 h-[2000px] bg-yellow-400/50 border-l-2 border-dashed border-yellow-200 ${activeTool === 'select' ? 'cursor-ew-resize hover:bg-yellow-400/70' : 'pointer-events-none'}`}
            style={{ left: levelData.finishLineX, top: -1000 }}
            onMouseDown={handleFinishMouseDown}
          >
            <div className="absolute top-[1000px] left-2 bg-yellow-400 text-black text-xs font-bold px-1 rounded whitespace-nowrap pointer-events-none">FINISH LINE</div>
          </div>

          {/* Objects */}
          {levelData.genericObjects.map(renderObject)}
        </div>
      </div>
    </div>
  );
}
