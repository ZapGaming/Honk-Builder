import React, { useState, useEffect } from 'react';
import { LevelData, GenericObject, DEFAULT_LEVEL } from '../../types';
import { generateId } from '../../utils/helpers';
import GameCanvas from './GameCanvas';
import Sidebar from './Sidebar';
import PropertiesPanel from './PropertiesPanel';
import { Download, Upload, Play, Undo2, Redo2, Layers } from 'lucide-react';
import { useHistory } from '../../hooks/useHistory';

export default function EditorLayout() {
  const { state: levelData, set: setLevelData, undo, redo, canUndo, canRedo } = useHistory<LevelData>(DEFAULT_LEVEL);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<'select' | 'pan' | 'place'>('select');
  const [activeObjectType, setActiveObjectType] = useState<string | null>(null);

  // Load initial example data if empty
  useEffect(() => {
    // In a real app, we might load from local storage or an API
  }, []);

  const handleUpdateLevel = (updates: Partial<LevelData>) => {
    setLevelData(prev => ({ ...prev, ...updates }));
  };

  const handleAddObject = (obj: GenericObject) => {
    setLevelData(prev => ({
      ...prev,
      genericObjects: [...prev.genericObjects, obj]
    }));
  };

  const handleUpdateObject = (updatedObj: GenericObject) => {
    setLevelData(prev => ({
      ...prev,
      genericObjects: prev.genericObjects.map(obj => 
        obj.id === updatedObj.id ? updatedObj : obj
      )
    }));
  };

  const handleDeleteObject = (id: string) => {
    setLevelData(prev => ({
      ...prev,
      genericObjects: prev.genericObjects.filter(obj => obj.id !== id)
    }));
    if (selectedObjectId === id) setSelectedObjectId(null);
  };

  const handleDuplicateObject = (id: string) => {
    const obj = levelData.genericObjects.find(o => o.id === id);
    if (obj) {
      const newObj = {
        ...obj,
        id: generateId(),
        x: obj.x + 20,
        y: obj.y + 20
      };
      handleAddObject(newObj);
      setSelectedObjectId(newObj.id);
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const json = JSON.parse(event.target?.result as string);
          // Add IDs to imported objects if missing
          const processedObjects = (json.genericObjects || []).map((obj: any) => ({
            ...obj,
            id: obj.id || generateId()
          }));
          
          setLevelData({
            ...DEFAULT_LEVEL,
            ...json,
            genericObjects: processedObjects
          });
        } catch (err) {
          alert('Failed to parse JSON');
          console.error(err);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleExport = () => {
    // Clean up internal IDs before export
    const exportData = {
      ...levelData,
      genericObjects: levelData.genericObjects.map(({ id, ...rest }) => rest)
    };
    
    const json = JSON.stringify(exportData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${levelData.name.replace(/\s+/g, '_') || 'level'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedObjectId) {
          handleDeleteObject(selectedObjectId);
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        if (selectedObjectId) {
          handleDuplicateObject(selectedObjectId);
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
      }
      
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        if (canRedo) redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedObjectId, levelData.genericObjects, canUndo, canRedo, undo, redo]);

  return (
    <div className="flex flex-col h-screen bg-neutral-950 text-neutral-200 font-sans relative overflow-hidden">
      {/* Background with gradient/image for glass effect */}
      <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-neutral-900/90 to-black/90 pointer-events-none" />

      {/* Top Bar */}
      <div className="h-14 border-b border-white/10 flex items-center justify-between px-4 bg-white/5 backdrop-blur-md z-10 relative shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="font-bold text-white">H</span>
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">Honk Builder</h1>
          </div>
          
          <div className="h-6 w-px bg-white/10" />
          
          <div className="flex items-center gap-1">
            <button 
              onClick={undo} 
              disabled={!canUndo}
              className={`p-2 rounded-md transition-all ${canUndo ? 'hover:bg-white/10 text-white' : 'text-white/20 cursor-not-allowed'}`}
              title="Undo (Ctrl+Z)"
            >
              <Undo2 size={18} />
            </button>
            <button 
              onClick={redo} 
              disabled={!canRedo}
              className={`p-2 rounded-md transition-all ${canRedo ? 'hover:bg-white/10 text-white' : 'text-white/20 cursor-not-allowed'}`}
              title="Redo (Ctrl+Y)"
            >
              <Redo2 size={18} />
            </button>
          </div>

          <div className="h-6 w-px bg-white/10" />

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-md cursor-pointer text-xs font-medium transition-all">
              <Upload size={14} />
              Import
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-md text-xs font-medium transition-all"
            >
              <Download size={14} />
              Export
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 rounded-full border border-white/5">
             <Layers size={14} className="text-neutral-400" />
             <span className="text-xs text-neutral-400">Layer:</span>
             <select 
               value={levelData.layers.currentLayer}
               onChange={(e) => handleUpdateLevel({ layers: { ...levelData.layers, currentLayer: Number(e.target.value) } })}
               className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer"
             >
               {[1, 2, 3].map(l => <option key={l} value={l} className="bg-neutral-900">Layer {l}</option>)}
             </select>
          </div>

          <button className="flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white rounded-md text-xs font-bold transition-all shadow-lg shadow-green-900/20 border border-white/10">
            <Play size={14} fill="currentColor" />
            TEST LEVEL
          </button>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex overflow-hidden z-10 relative">
        <Sidebar 
          activeTool={activeTool}
          setActiveTool={setActiveTool}
          activeObjectType={activeObjectType}
          setActiveObjectType={setActiveObjectType}
        />
        
        <GameCanvas 
          levelData={levelData}
          onUpdateObject={handleUpdateObject}
          onAddObject={handleAddObject}
          onDeleteObject={handleDeleteObject}
          onUpdateLevel={handleUpdateLevel}
          selectedObjectId={selectedObjectId}
          onSelectObject={setSelectedObjectId}
          activeTool={activeTool}
          activeObjectType={activeObjectType}
        />

        <PropertiesPanel 
          levelData={levelData}
          selectedObjectId={selectedObjectId}
          onUpdateLevel={handleUpdateLevel}
          onUpdateObject={handleUpdateObject}
          onDeleteObject={handleDeleteObject}
          onDuplicateObject={handleDuplicateObject}
        />
      </div>
    </div>
  );
}
