import React from 'react';
import { LevelData, GenericObject } from '../../types';
import { Trash2, Copy } from 'lucide-react';

interface PropertiesPanelProps {
  levelData: LevelData;
  selectedObjectId: string | null;
  onUpdateLevel: (data: Partial<LevelData>) => void;
  onUpdateObject: (obj: GenericObject) => void;
  onDeleteObject: (id: string) => void;
  onDuplicateObject: (id: string) => void;
}

export default function PropertiesPanel({
  levelData,
  selectedObjectId,
  onUpdateLevel,
  onUpdateObject,
  onDeleteObject,
  onDuplicateObject
}: PropertiesPanelProps) {
  const selectedObject = selectedObjectId 
    ? levelData.genericObjects.find(o => o.id === selectedObjectId)
    : null;

  const InputField = ({ label, value, onChange, type = "text", step }: any) => (
    <div className="space-y-1.5">
      <label className="text-[10px] text-white/50 uppercase tracking-wider font-medium">{label}</label>
      <input
        type={type}
        step={step}
        value={value}
        onChange={onChange}
        className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:border-blue-500/50 focus:bg-black/40 focus:outline-none transition-all"
      />
    </div>
  );

  const CheckboxField = ({ label, checked, onChange }: any) => (
    <label className="flex items-center gap-3 cursor-pointer group p-2 rounded-md hover:bg-white/5 transition-colors">
      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${checked ? 'bg-blue-500 border-blue-500' : 'border-white/20 group-hover:border-white/40'}`}>
        {checked && <div className="w-2 h-2 bg-white rounded-sm" />}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
      <span className="text-sm text-white/80 group-hover:text-white">{label}</span>
    </label>
  );

  if (selectedObject) {
    return (
      <div className="w-80 bg-white/5 backdrop-blur-md border-l border-white/10 flex flex-col h-full overflow-y-auto shadow-xl z-20">
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
          <h2 className="text-white font-semibold text-sm">Object Properties</h2>
          <div className="flex gap-1">
            <button 
              onClick={() => onDuplicateObject(selectedObject.id)}
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-all"
              title="Duplicate"
            >
              <Copy size={16} />
            </button>
            <button 
              onClick={() => onDeleteObject(selectedObject.id)}
              className="p-2 text-red-400/80 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-all"
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          <div className="space-y-1.5">
            <label className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Type</label>
            <div className="text-sm text-blue-200 font-mono bg-blue-500/10 border border-blue-500/20 px-3 py-2 rounded-md">
              {selectedObject.type}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <InputField 
              label="X Position" 
              type="number" 
              value={selectedObject.x} 
              onChange={(e: any) => onUpdateObject({ ...selectedObject, x: Number(e.target.value) })} 
            />
            <InputField 
              label="Y Position" 
              type="number" 
              value={selectedObject.y} 
              onChange={(e: any) => onUpdateObject({ ...selectedObject, y: Number(e.target.value) })} 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Rotation (Radians)</label>
            <div className="flex gap-3 items-center">
              <input
                type="number"
                step="0.1"
                value={selectedObject.a || 0}
                onChange={(e) => onUpdateObject({ ...selectedObject, a: Number(e.target.value) })}
                className="flex-1 bg-black/20 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:border-blue-500/50 focus:bg-black/40 focus:outline-none transition-all"
              />
              <input 
                type="range" 
                min="0" 
                max={Math.PI * 2} 
                step="0.1"
                value={selectedObject.a || 0}
                onChange={(e) => onUpdateObject({ ...selectedObject, a: Number(e.target.value) })}
                className="w-20 accent-blue-500"
              />
            </div>
          </div>

          <InputField 
            label="Scale" 
            type="number" 
            step="0.1"
            value={selectedObject.s || 1} 
            onChange={(e: any) => onUpdateObject({ ...selectedObject, s: Number(e.target.value) })} 
          />

          {/* Type specific properties */}
          {selectedObject.type === 'speedRing' && (
            <div className="p-3 bg-white/5 rounded-lg space-y-3 border border-white/5">
              <h3 className="text-xs font-bold text-white/60 uppercase">Ring Settings</h3>
              <InputField 
                label="Speed Boost (sB)" 
                type="number" 
                value={selectedObject.sB || 0} 
                onChange={(e: any) => onUpdateObject({ ...selectedObject, sB: Number(e.target.value) })} 
              />
              <InputField 
                label="Duration (sbD)" 
                type="number" 
                value={selectedObject.sbD || 0} 
                onChange={(e: any) => onUpdateObject({ ...selectedObject, sbD: Number(e.target.value) })} 
              />
            </div>
          )}

          {selectedObject.type === 'teleporter' && (
            <div className="p-3 bg-white/5 rounded-lg space-y-3 border border-white/5">
              <h3 className="text-xs font-bold text-white/60 uppercase">Teleporter Settings</h3>
              <InputField 
                label="Teleporter ID" 
                value={selectedObject.teleporterId || ''} 
                onChange={(e: any) => onUpdateObject({ ...selectedObject, teleporterId: e.target.value })} 
              />
              <InputField 
                label="Pair ID" 
                value={selectedObject.teleporterPairId || ''} 
                onChange={(e: any) => onUpdateObject({ ...selectedObject, teleporterPairId: e.target.value })} 
              />
              <div className="space-y-1.5">
                <label className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={selectedObject.color || '#ffff00'}
                    onChange={(e) => onUpdateObject({ ...selectedObject, color: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer border-none bg-transparent"
                  />
                  <input
                    type="text"
                    value={selectedObject.color || '#ffff00'}
                    onChange={(e) => onUpdateObject({ ...selectedObject, color: e.target.value })}
                    className="flex-1 bg-black/20 border border-white/10 rounded-md px-3 py-1 text-sm text-white focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white/5 backdrop-blur-md border-l border-white/10 flex flex-col h-full overflow-y-auto shadow-xl z-20">
      <div className="p-4 border-b border-white/10 bg-white/5">
        <h2 className="text-white font-semibold text-sm">Level Settings</h2>
      </div>
      
      <div className="p-4 space-y-6">
        <InputField 
          label="Level Name" 
          value={levelData.name} 
          onChange={(e: any) => onUpdateLevel({ name: e.target.value })} 
        />

        <div className="space-y-1.5">
          <label className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Description</label>
          <textarea
            value={levelData.description}
            onChange={(e) => onUpdateLevel({ description: e.target.value })}
            className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:border-blue-500/50 focus:bg-black/40 focus:outline-none transition-all h-24 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InputField 
            label="Gravity" 
            type="number" 
            step="0.1"
            value={levelData.gravity} 
            onChange={(e: any) => onUpdateLevel({ gravity: Number(e.target.value) })} 
          />
          <InputField 
            label="Scroll Speed" 
            type="number" 
            value={levelData.scrollSpeed} 
            onChange={(e: any) => onUpdateLevel({ scrollSpeed: Number(e.target.value) })} 
          />
        </div>

        <InputField 
          label="Finish Line X" 
          type="number" 
          value={levelData.finishLineX} 
          onChange={(e: any) => onUpdateLevel({ finishLineX: Number(e.target.value) })} 
        />

        <div className="space-y-1.5">
          <label className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Start Position</label>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              placeholder="X"
              value={levelData.birdStartX}
              onChange={(e) => onUpdateLevel({ birdStartX: Number(e.target.value) })}
              className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:border-blue-500/50 focus:bg-black/40 focus:outline-none"
            />
            <input
              type="number"
              placeholder="Y"
              value={levelData.birdStartY}
              onChange={(e) => onUpdateLevel({ birdStartY: Number(e.target.value) })}
              className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:border-blue-500/50 focus:bg-black/40 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-white/10">
          <CheckboxField 
            label="Antigravity" 
            checked={levelData.antigravity} 
            onChange={(e: any) => onUpdateLevel({ antigravity: e.target.checked })} 
          />
          <CheckboxField 
            label="Y-Track Camera" 
            checked={levelData.yTrack} 
            onChange={(e: any) => onUpdateLevel({ yTrack: e.target.checked })} 
          />
          <CheckboxField 
            label="Enable Floor" 
            checked={levelData.floor} 
            onChange={(e: any) => onUpdateLevel({ floor: e.target.checked })} 
          />
        </div>

        <div className="space-y-3 pt-4 border-t border-white/10">
          <label className="text-[10px] text-white/50 uppercase tracking-wider font-medium">Background Colors</label>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="text-[10px] text-white/40">Top</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={levelData.gradientTopColor}
                  onChange={(e) => onUpdateLevel({ gradientTopColor: e.target.value })}
                  className="w-full h-8 bg-transparent border border-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-white/40">Bottom</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={levelData.gradientBottomColor}
                  onChange={(e) => onUpdateLevel({ gradientBottomColor: e.target.value })}
                  className="w-full h-8 bg-transparent border border-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
