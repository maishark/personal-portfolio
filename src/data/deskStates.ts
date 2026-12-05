export type DeskStateId =
  | 'default'
  | 'coffee'
  | 'phone'
  | 'mouse'
  | 'chair'
  | 'notebook'
  | 'lamp';

export type ScenePhaseId = 'rainyNight' | 'clearNight' | 'dawn';

export interface HitboxRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface DeskStateConfig {
  id: DeskStateId;
  label: string;
  objectName: string;
  imagePath: string;
  secondaryImagePath?: string;
  dawnImagePath: string;
  dawnSecondaryImagePath?: string;
  altText: string;
  announcement: string;
  accent: 'cyan' | 'amber';
  interactive: boolean;
  hitbox?: HitboxRect;
}

export const SCENE_BASE_FRAMES: Record<
  ScenePhaseId,
  {
    label: string;
    typingA: string;
    typingB: string;
  }
> = {
  rainyNight: {
    label: 'Rainy Night',
    typingA: '/assets/media/hero_3_7d3f7702.jpg',
    typingB: '/assets/media/hero_9-_changed_rain_drops_and_hands_position_cb700914.jpg',
  },
  clearNight: {
    label: 'Clear Night',
    typingA: '/assets/media/hero-_night_no_rain_7cbc8c5d.jpg',
    typingB: '/assets/media/hero-_night_no_rain_7cbc8c5d.jpg',
  },
  dawn: {
    label: 'Early Dawn',
    typingA: '/assets/media/hero_14-_dawn_no_rain_0dfbabb5.jpg',
    typingB: '/assets/media/hero_14-_dawn_hand_position_changed_in_keyboard_28b17d0a.jpg',
  },
};

// Gentle bidirectional loop so rain clears smoothly into dawn and eases back cleanly
export const SCENE_CYCLE_ORDER: ScenePhaseId[] = [
  'rainyNight',
  'clearNight',
  'dawn',
  'clearNight',
];

export const DEFAULT_CODING_FRAMES = {
  typingA: SCENE_BASE_FRAMES.rainyNight.typingA,
  typingB: SCENE_BASE_FRAMES.rainyNight.typingB,
} as const;

export const DESK_STATES: DeskStateConfig[] = [
  {
    id: 'default',
    label: 'Coding',
    objectName: 'Dual Monitors & Keyboard',
    imagePath: SCENE_BASE_FRAMES.rainyNight.typingA,
    secondaryImagePath: SCENE_BASE_FRAMES.rainyNight.typingB,
    dawnImagePath: SCENE_BASE_FRAMES.dawn.typingA,
    dawnSecondaryImagePath: SCENE_BASE_FRAMES.dawn.typingB,
    altText:
      'Pixel art animation of Maisha coding at her keyboard in front of dual monitors as the weather clears from rainy night to dawn.',
    announcement: 'Maisha is coding at her keyboard',
    accent: 'cyan',
    interactive: false,
  },
  {
    id: 'coffee',
    label: 'Coffee Mug',
    objectName: 'Coffee Mug',
    imagePath: '/assets/media/hero_8-_coffee_sip_without_mug_in_desk_a8b2671a.jpg',
    dawnImagePath: '/assets/media/hero_14-_dawn_coffee_drinking_fd728ea3.jpg',
    altText:
      'Pixel art illustration of Maisha sipping from her steaming coffee mug with the mug picked up off the desk.',
    announcement: 'Maisha is now drinking coffee',
    accent: 'amber',
    interactive: true,
    hitbox: {
      left: 19.5,
      top: 60.5,
      width: 9.5,
      height: 7.5,
    },
  },
  {
    id: 'phone',
    label: 'Smartphone',
    objectName: 'Smartphone',
    imagePath: '/assets/media/hero_4_fb8b9c8d.jpg',
    secondaryImagePath: '/assets/media/hero_5_6b09b209.jpg',
    dawnImagePath: '/assets/media/hero_14-_dawn_doomscrolling_1_c4812c1e.jpg',
    dawnSecondaryImagePath: '/assets/media/hero_14-_dawn_doomscrolling_2_e57f3711.jpg',
    altText:
      'Pixel art illustration of Maisha scrolling on her glowing smartphone.',
    announcement: 'Maisha is checking her phone',
    accent: 'cyan',
    interactive: true,
    hitbox: {
      left: 30.5,
      top: 66,
      width: 15,
      height: 7.5,
    },
  },
  {
    id: 'mouse',
    label: 'Desk Mouse',
    objectName: 'Desk Mouse',
    imagePath: '/assets/media/hero_10-_holding_mouse_ab2fbc40.jpg',
    secondaryImagePath:
      '/assets/media/hero_11-_clicking_mouse__hand_change_keyboard_and_expression_sad_4d93e7a2.jpg',
    dawnImagePath: '/assets/media/hero_14-_dawn_mouse_holding_a77f90e5.jpg',
    dawnSecondaryImagePath:
      '/assets/media/hero_14-_mouse_clicking_and_keyboard_hand_position_change_1de62f35.jpg',
    altText:
      'Pixel art illustration of Maisha moving and clicking her computer mouse.',
    announcement: 'Maisha is using her mouse',
    accent: 'cyan',
    interactive: true,
    hitbox: {
      left: 55,
      top: 57,
      width: 9.5,
      height: 7,
    },
  },
  {
    id: 'chair',
    label: 'Chair',
    objectName: 'Chair',
    imagePath: '/assets/media/hero_12-_resting_788429f4.jpg',
    dawnImagePath: '/assets/media/hero_14_dawn-_resting_7f0c2c5d.jpg',
    altText:
      'Pixel art illustration of Maisha leaning back in her ergonomic chair to rest.',
    announcement: 'Maisha leaned back in her chair to rest',
    accent: 'amber',
    interactive: true,
    hitbox: {
      left: 76,
      top: 41,
      width: 22,
      height: 44,
    },
  },
  {
    id: 'notebook',
    label: 'Notebook',
    objectName: 'Notebook',
    imagePath: '/assets/media/hero6_f3019a44.jpg',
    dawnImagePath: '/assets/media/hero_14-_dawn_notebook_60252a47.jpg',
    altText:
      'Pixel art illustration of Maisha writing notes in her spiral notebook under the warm desk lamp.',
    announcement: 'Maisha is sketching ideas in her notebook',
    accent: 'amber',
    interactive: true,
    hitbox: {
      left: 16.5,
      top: 68.5,
      width: 13.5,
      height: 7,
    },
  },
  {
    id: 'lamp',
    label: 'Desk Lamp',
    objectName: 'Desk Lamp',
    imagePath: '/assets/media/hero2_6a545412.jpg',
    dawnImagePath: '/assets/media/hero_14_dawn_lamp_on_f360432c.jpg',
    altText:
      'Pixel art illustration of Maisha typing with her warm amber desk lamp switched on.',
    announcement: 'Maisha turned on her warm amber desk lamp',
    accent: 'amber',
    interactive: true,
    hitbox: {
      left: 5,
      top: 46,
      width: 11,
      height: 27,
    },
  },
];
