import React from 'react';
import { OBJECT_TYPES } from '../../types';
import { MousePointer2, Hand } from 'lucide-react';

interface SidebarProps {
  activeTool: 'select' | 'pan' | 'place';
  setActiveTool: (tool: 'select' | 'pan' | 'place') => void;
  activeObjectType: string | null;
  setActiveObjectType: (type: string | null) => void;
}

export default function Sidebar({
  activeTool,
  setActiveTool,
  activeObjectType,
  setActiveObjectType
}: SidebarProps) {
  
  // Group objects by category
  const categories = Array.from(new Set(OBJECT_TYPES.map(t => t.category)));

  return (
    <div className="w-64 bg-white/5 backdrop-blur-md border-r border-white/10 flex flex-col h-full shadow-xl z-20">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-white/80 font-semibold mb-4 text-xs uppercase tracking-wider">Tools</h2>
        <div className="flex gap-2">
          <button
            className={`flex-1 p-3 rounded-lg flex flex-col items-center gap-1.5 text-xs transition-all border ${
              activeTool === 'select' 
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                : 'bg-white/5 border-white/5 text-neutral-400 hover:bg-white/10 hover:border-white/10'
            }`}
            onClick={() => setActiveTool('select')}
          >
            <MousePointer2 size={20} />
            Select
          </button>
          <button
            className={`flex-1 p-3 rounded-lg flex flex-col items-center gap-1.5 text-xs transition-all border ${
              activeTool === 'pan' 
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                : 'bg-white/5 border-white/5 text-neutral-400 hover:bg-white/10 hover:border-white/10'
            }`}
            onClick={() => setActiveTool('pan')}
          >
            <Hand size={20} />
            Pan
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <h2 className="text-white/80 font-semibold mb-4 text-xs uppercase tracking-wider">Objects</h2>
        
        {categories.map(category => (
          <div key={category} className="mb-6">
            <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3 pl-1">{category}</h3>
            <div className="grid grid-cols-2 gap-2">
              {OBJECT_TYPES.filter(t => t.category === category).map(obj => (
                <button
                  key={obj.type}
                  className={`p-2 rounded-lg border text-left transition-all group relative overflow-hidden ${
                    activeTool === 'place' && activeObjectType === obj.type
                      ? 'bg-blue-500/20 border-blue-500/50 ring-1 ring-blue-500/30'
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                  }`}
                  onClick={() => {
                    setActiveTool('place');
                    setActiveObjectType(obj.type);
                  }}
                >
                  <div 
                    className="w-full h-10 mb-2 rounded flex items-center justify-center shadow-inner relative"
                    style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                  >
                    <div 
                      className="w-4 h-4 rounded-sm shadow-lg"
                      style={{ backgroundColor: obj.color }}
                    />
                  </div>
                  <div className={`text-[10px] font-medium truncate transition-colors ${
                    activeTool === 'place' && activeObjectType === obj.type ? 'text-blue-200' : 'text-neutral-400 group-hover:text-neutral-200'
                  }`}>
                    {obj.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
