export interface MidiConfig {
  restartOnDeath: boolean;
  volume: number;
}

export interface LayersConfig {
  currentLayer: number;
  maxLayers: number;
}

export interface GenericObject {
  type: string;
  x: number;
  y: number;
  z?: number;
  a?: number; // Angle in radians
  s?: number; // Scale
  w?: number; // Width
  h?: number; // Height
  color?: string;
  
  // Speed Ring specific
  sB?: number;
  sbD?: number;
  
  // Ground Juice specific
  duration?: number;
  jumpForce?: number;
  
  // Teleporter specific
  teleporterId?: string;
  teleporterPairId?: string;
  cooldownDuration?: number;
  transitionDuration?: number;
  syncColorWithPair?: boolean;
  
  // Ice block specific
  fY?: boolean; // Flip Y?
  
  // Thwomp specific
  uS?: number;
  dS?: number;
  mR?: number;
  direction?: string;
  st?: string;
  
  // Trigger specific
  targetScrollSpeed?: number;
  tA?: string; // Trigger Axis
  isTriggered?: boolean;
  targetTopColor?: string;
  targetBottomColor?: string;
  fadeDuration?: number;
  oT?: string; // Object Type for spawn
  spawnSpeed?: number;
  
  // Music Block
  musicalNote?: string;
  instrumentType?: string;
  
  // Mushroom
  sF?: number; // Scale Factor?
  gF?: number; // Growth Factor?
  
  // Star
  invincibilityDuration?: number;
  
  // Internal editor properties
  id: string; // Unique ID for the editor
}

export interface CompletionRequirement {
  type: string;
}

export interface LevelData {
  name: string;
  description: string;
  version: number;
  scrollSpeed: number;
  gravity: number;
  antigravity: boolean;
  yTrack: boolean;
  gradientTopColor: string;
  gradientBottomColor: string;
  disableBackgroundMusic: boolean;
  midiConfig: MidiConfig;
  birdStartX: number;
  birdStartY: number;
  pipes: any[];
  bullets: any[];
  bulletTriggers: any[];
  layers: LayersConfig;
  genericObjects: GenericObject[];
  finishLineX: number;
  completionRequirement: CompletionRequirement;
  propelFlap: boolean;
  propelFlapForceX: number;
  propelFlapForceY: number;
  floor: boolean;
}

export const DEFAULT_LEVEL: LevelData = {
  name: "New Level",
  description: "",
  version: 1.0,
  scrollSpeed: 0,
  gravity: 1,
  antigravity: true,
  yTrack: true,
  gradientTopColor: "#87ffaf",
  gradientBottomColor: "#d1ff94",
  disableBackgroundMusic: false,
  midiConfig: {
    restartOnDeath: false,
    volume: 100
  },
  birdStartX: 100,
  birdStartY: 300,
  pipes: [],
  bullets: [],
  bulletTriggers: [],
  layers: {
    currentLayer: 1,
    maxLayers: 3
  },
  genericObjects: [],
  finishLineX: 3000,
  completionRequirement: {
    type: "crossFinishLine"
  },
  propelFlap: false,
  propelFlapForceX: 8,
  propelFlapForceY: -8,
  floor: false
};

export const OBJECT_TYPES = [
  // Blocks
  { type: 'glueBlock', label: 'Glue Block', category: 'Blocks', color: '#fbbf24' },
  { type: 'iceBlock', label: 'Ice Block', category: 'Blocks', color: '#60a5fa' },
  { type: 'bounceBlock', label: 'Bounce Block', category: 'Blocks', color: '#f472b6' },
  { type: 'bounceBlockA', label: 'Bounce Block A', category: 'Blocks', color: '#f472b6' },
  { type: 'bounceBlockB', label: 'Bounce Block B', category: 'Blocks', color: '#f472b6' },
  { type: 'bounceBlockD', label: 'Bounce Block D', category: 'Blocks', color: '#f472b6' },
  { type: 'animatedBounceBlock', label: 'Anim Bounce Block', category: 'Blocks', color: '#ec4899' },
  { type: 'musicBlock', label: 'Music Block', category: 'Blocks', color: '#8b5cf6' },
  { type: 'sandBlock', label: 'Sand Block', category: 'Blocks', color: '#d6d3d1' },
  { type: 'glassBlock', label: 'Glass Block', category: 'Blocks', color: '#a5f3fc' },
  { type: 'graniteBlock', label: 'Granite Block', category: 'Blocks', color: '#57534e' },
  { type: 'plank', label: 'Plank', category: 'Blocks', color: '#78350f' },
  { type: 'steelBar', label: 'Steel Bar', category: 'Blocks', color: '#94a3b8' },
  { type: 'colorBlock', label: 'Color Block', category: 'Blocks', color: '#ef4444' },

  // Hazards
  { type: 'Spikes', label: 'Spikes', category: 'Hazards', color: '#9ca3af' },
  { type: 'thwomp', label: 'Thwomp', category: 'Hazards', color: '#475569' },
  { type: 'thwompPipe', label: 'Thwomp Pipe', category: 'Hazards', color: '#1e293b' },
  { type: 'fireball', label: 'Fireball', category: 'Hazards', color: '#ef4444' },

  // Mechanics
  { type: 'speedRing', label: 'Speed Ring', category: 'Mechanics', color: '#34d399' },
  { type: 'teleporter', label: 'Teleporter', category: 'Mechanics', color: '#a78bfa' },
  { type: 'heavyWeight', label: 'Heavy Weight', category: 'Mechanics', color: '#1f2937' },
  { type: 'lightWeight', label: 'Light Weight', category: 'Mechanics', color: '#d1d5db' },
  { type: 'PipeTip', label: 'Pipe Tip', category: 'Mechanics', color: '#22c55e' },
  { type: 'PipeBody', label: 'Pipe Body', category: 'Mechanics', color: '#22c55e' },

  // Items
  { type: 'antiGravityApple', label: 'Anti-Grav Apple', category: 'Items', color: '#ef4444' },
  { type: 'groundJuice', label: 'Ground Juice', category: 'Items', color: '#8b5cf6' },
  { type: 'tinyMushroom', label: 'Tiny Mushroom', category: 'Items', color: '#f87171' },
  { type: 'bigMushroom', label: 'Big Mushroom', category: 'Items', color: '#dc2626' },
  { type: 'ghostEgg', label: 'Ghost Egg', category: 'Items', color: '#f3f4f6' },
  { type: 'invincibilityStar', label: 'Invincibility Star', category: 'Items', color: '#fbbf24' },
  { type: 'invulnerabilityStar', label: 'Invulnerability Star', category: 'Items', color: '#fcd34d' },

  // Triggers
  { type: 'speedTrigger', label: 'Speed Trigger', category: 'Triggers', color: '#3b82f6' },
  { type: 'gradientTrigger', label: 'Gradient Trigger', category: 'Triggers', color: '#8b5cf6' },
  { type: 'objectSpawnTrigger', label: 'Spawn Trigger', category: 'Triggers', color: '#10b981' },

  // Decor
  { type: 'cloud1', label: 'Cloud 1', category: 'Decor', color: '#ffffff' },
  { type: 'cloud2', label: 'Cloud 2', category: 'Decor', color: '#ffffff' },
  { type: 'colorTile', label: 'Color Tile', category: 'Decor', color: '#fcd34d' },
  { type: 'floorGrass', label: 'Floor Grass', category: 'Decor', color: '#22c55e' },
  { type: 'floorDirt', label: 'Floor Dirt', category: 'Decor', color: '#78350f' },
  { type: 'rock1', label: 'Rock 1', category: 'Decor', color: '#57534e' },
  { type: 'rock2', label: 'Rock 2', category: 'Decor', color: '#57534e' },
  { type: 'tree', label: 'Tree', category: 'Decor', color: '#166534' },
  { type: 'oxskull', label: 'Ox Skull', category: 'Decor', color: '#e5e7eb' },
  { type: 'decorativeFire', label: 'Decor Fire', category: 'Decor', color: '#f97316' },
  { type: 'flower1', label: 'Flower', category: 'Decor', color: '#f472b6' },
  { type: 'tulip2a', label: 'Tulip A', category: 'Decor', color: '#ef4444' },
  { type: 'tulip2b', label: 'Tulip B', category: 'Decor', color: '#ef4444' },
  { type: 'signPostUp', label: 'Sign Up', category: 'Decor', color: '#92400e' },
  { type: 'signPostRight', label: 'Sign Right', category: 'Decor', color: '#92400e' },
  { type: 'signPostDown', label: 'Sign Down', category: 'Decor', color: '#92400e' },
  { type: 'signPostLeft', label: 'Sign Left', category: 'Decor', color: '#92400e' },
];
