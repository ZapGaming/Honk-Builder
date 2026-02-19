import { GenericObject } from '../types';

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const createObject = (type: string, x: number, y: number): GenericObject => {
  const base: GenericObject = {
    id: generateId(),
    type,
    x,
    y,
  };

  // Add default properties based on type
  switch (type) {
    case 'speedRing':
      return { ...base, sB: 6, sbD: 3, s: 2 };
    case 'teleporter':
      return { 
        ...base, 
        s: 5, 
        color: '#ffff00', 
        cooldownDuration: 1, 
        transitionDuration: 200,
        syncColorWithPair: true,
        teleporterId: `tp_${generateId()}`,
        teleporterPairId: 'pair_1'
      };
    case 'groundJuice':
      return { ...base, duration: 120, jumpForce: -15 };
    case 'Spikes':
      return { ...base, a: 0 };
    case 'colorTile':
    case 'colorBlock':
      return { ...base, color: '#00fffb', s: 2, a: 0 };
    case 'musicBlock':
      return { ...base, musicalNote: 'C4', instrumentType: 'sine' };
    case 'thwompPipe':
      return { ...base, uS: 0, dS: 0, mR: 75, direction: 'up', st: 'moving_up' };
    case 'speedTrigger':
      return { ...base, targetScrollSpeed: 2.4, tA: 'x', z: 60, isTriggered: false };
    case 'gradientTrigger':
      return { ...base, targetTopColor: '#536497', targetBottomColor: '#2e9ed6', fadeDuration: 1, tA: 'x', z: 60, isTriggered: false };
    case 'objectSpawnTrigger':
      return { ...base, oT: 'bounceBlock', spawnSpeed: 4, tA: 'x', z: 60, isTriggered: false };
    case 'tinyMushroom':
      return { ...base, sF: 0.5 };
    case 'bigMushroom':
      return { ...base, gF: 2 };
    case 'invincibilityStar':
    case 'invulnerabilityStar':
      return { ...base, invincibilityDuration: 5 };
    default:
      return base;
  }
};
