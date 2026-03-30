export const GAME_COLORS = [
  { id: 'cyan',     hex: '#00F5FF', name: 'Cyan'     },
  { id: 'magenta',  hex: '#FF00E5', name: 'Magenta'  },
  { id: 'lime',     hex: '#B4FF00', name: 'Lima'     },
  { id: 'electric', hex: '#4D4DFF', name: 'Eléctrico'},
  { id: 'amber',    hex: '#FFB300', name: 'Ámbar'    },
  { id: 'lavender', hex: '#C9B8FF', name: 'Lavanda'  },
  { id: 'mint',     hex: '#A8FFDA', name: 'Menta'    },
  { id: 'blush',    hex: '#FFB3C6', name: 'Rosa'     },
  { id: 'sky',      hex: '#B3E5FF', name: 'Cielo'    },
  { id: 'cream',    hex: '#FFF4C2', name: 'Crema'    }
];

export const COLOR_TRAPS = {
  'cyan':     { id: 'cyan_trap',     hex: '#00D5DF', name: 'Cyan oscuro' },
  'magenta':  { id: 'magenta_trap',  hex: '#DF00C5', name: 'Magenta oscuro' },
  'lime':     { id: 'lime_trap',     hex: '#94DF00', name: 'Lima oscuro' },
  'electric': { id: 'electric_trap', hex: '#2D2DDF', name: 'Eléctrico oscuro' },
  'amber':    { id: 'amber_trap',    hex: '#DF9300', name: 'Ámbar oscuro' },
  'lavender': { id: 'lavender_trap', hex: '#A998DF', name: 'Lavanda oscuro' },
  'mint':     { id: 'mint_trap',     hex: '#88DFBA', name: 'Menta oscuro' },
  'blush':    { id: 'blush_trap',    hex: '#DF93A6', name: 'Rosa oscuro' },
  'sky':      { id: 'sky_trap',      hex: '#93C5DF', name: 'Cielo oscuro' },
  'cream':    { id: 'cream_trap',    hex: '#DFD4A2', name: 'Crema oscuro' }
};

export const Colors = {
  selectColors(count, similarityLevel) {
    let available = [...GAME_COLORS];
    let selected = [];
    
    // Simplification for now: grab random colors without strictly grouping by similarity metric,
    // as our primary tool for difficulty is the TRAP colors in later levels.
    for (let i = 0; i < count; i++) {
      if (available.length === 0) break;
      const idx = Math.floor(Math.random() * available.length);
      selected.push(available[idx]);
      available.splice(idx, 1);
    }
    return selected;
  },

  generateOptions(correctColors, totalOptions, includeTrap) {
    let options = [...correctColors];
    let available = GAME_COLORS.filter(c => !correctColors.includes(c));
    
    if (includeTrap && correctColors.length > 0) {
      const baseTrapTarget = correctColors[Math.floor(Math.random() * correctColors.length)];
      if (COLOR_TRAPS[baseTrapTarget.id] && options.length < totalOptions) {
        options.push(COLOR_TRAPS[baseTrapTarget.id]);
      }
    }
    
    // Fill the rest
    while (options.length < totalOptions && available.length > 0) {
      const idx = Math.floor(Math.random() * available.length);
      options.push(available[idx]);
      available.splice(idx, 1);
    }
    
    // Shuffle
    return options.sort(() => Math.random() - 0.5);
  },

  colorDistance(hex1, hex2) {
    const parse = (c) => [
      parseInt(c.substr(1, 2), 16),
      parseInt(c.substr(3, 2), 16),
      parseInt(c.substr(5, 2), 16)
    ];
    const c1 = parse(hex1);
    const c2 = parse(hex2);
    // Euclidean distance
    return Math.sqrt(
      Math.pow(c1[0] - c2[0], 2) +
      Math.pow(c1[1] - c2[1], 2) +
      Math.pow(c1[2] - c2[2], 2)
    );
  },

  getSessionTheme() {
    const themes = ['cyan', 'magenta', 'lime', 'amber', 'electric'];
    return themes[Math.floor(Math.random() * themes.length)];
  },

  withAlpha(hex, alpha) {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
};
