// Configuración central del juego Lumatrix
export const CONFIG = {
  // Curva de dificultad (índice = tier, 0-9)
  DIFFICULTY: {
    memTime:         [5, 5, 4, 4, 3, 3, 2.5, 2, 1.5, 1],
    answerTime:      [15, 12, 10, 8, 7, 6, 5, 4, 3, 2.5],
    cells:           [1, 1, 2, 2, 3, 4, 4, 6, 6, 9],
    options:         [4, 4, 6, 6, 8, 8, 9, 9, 12, 16],
    colorSimilarity: ['far','far','medium','medium','close','close','very-close','very-close','trap','trap'],
    shape:           ['grid','grid','grid','tower','constellation','hex','hex','spiral','sequence','mirror']
  },

  // Hitos de nivel especiales
  MILESTONES: {
    5:   { message: 'Ahora son 2 colores',      event: 'two_colors'   },
    10:  { message: 'Primera forma alternativa', event: 'alt_shape'    },
    15:  { message: 'COLOR TRAP activado',       event: 'color_trap'   },
    20:  { message: 'Cuadrícula 3×3',            event: 'grid_3x3'     },
    25:  { message: 'Modo Símbolos',             event: 'symbols'      },
    30:  { message: 'SPEED ROUND',               event: 'speed_round'  },
    50:  { message: 'NIGHTMARE MODE',            event: 'nightmare'    },
    100: { message: 'LUMATRIX MASTER',           event: 'master_badge' },
    200: { message: 'NEURAL ARCHITECT',          event: 'neural_arch'  },
    500: { message: '¡LEYENDA DEL SISTEMA!',     event: 'legend'       }
  },

  // Sistema de rangos
  RANKS: [
    { minLevel: 0,   name: 'Initiate',  color: '#6B6B9A' },
    { minLevel: 10,  name: 'Adept',     color: '#A8FFDA' },
    { minLevel: 25,  name: 'Expert',    color: '#00F5FF' },
    { minLevel: 50,  name: 'Master',    color: '#B4FF00' },
    { minLevel: 100, name: 'Architect', color: '#FFB300' },
    { minLevel: 200, name: 'Neural God',color: '#FF00E5' }
  ],

  // Tabla de récords simulados
  LEADERBOARD: [
    { name: 'A1ex',    level: 312, score: 284400, badge: 'Neural Architect' },
    { name: 'N0va',    level: 250, score: 198750, badge: 'Lumatrix Master'  },
    { name: 'Pixel',   level: 180, score: 124600, badge: 'Expert'           },
    { name: 'R4ven',   level: 156, score: 98200,  badge: 'Expert'           },
    { name: 'Zara',    level: 143, score: 87400,  badge: 'Adept'            },
    { name: 'Ghost_X', level: 122, score: 71800,  badge: 'Adept'            },
    { name: 'Flux',    level: 98,  score: 54200,  badge: 'Adept'            },
    { name: 'Syn',     level: 87,  score: 43100,  badge: 'Adept'            }
  ],

  // Formas y sus niveles de desbloqueo
  SHAPES: {
    grid:          { minLevel: 1,  name: 'Grid Clásico'  },
    tower:         { minLevel: 8,  name: 'Torre'          },
    constellation: { minLevel: 10, name: 'Constelación'  },
    circles:       { minLevel: 15, name: 'Círculos'       },
    hex:           { minLevel: 20, name: 'Hexagonal'      },
    tetromino:     { minLevel: 25, name: 'Tetrominos'     },
    spiral:        { minLevel: 30, name: 'Espiral'        },
    sequence:      { minLevel: 35, name: 'Secuencia'      },
    mirror:        { minLevel: 45, name: 'Espejo'         },
    symbols:       { minLevel: 50, name: 'Símbolos'       }
  },

  // Multiplicadores de racha
  STREAK_MULTIPLIERS: [
    { streak: 3,  multiplier: 1.5, label: '🔥 RACHA',   effect: 'fire'    },
    { streak: 5,  multiplier: 2.0, label: '⚡ COMBO',   effect: 'thunder' },
    { streak: 10, multiplier: 3.0, label: '💥 INFERNO', effect: 'gold'    }
  ],

  // Textos motivadores rotativos durante memorización
  MEMO_TEXTS: [
    'Memoriza el patrón...',
    'Observa los colores...',
    'Grábalo en tu mente...',
    'Concéntrate...',
    'Casi... ya...',
    'Enfoca tu mente...',
    'Cada color importa...'
  ],

  // Textos de acierto
  SUCCESS_TEXTS: ['PERFECT!', '¡CORRECTO!', 'EXACTO.', '¡INCREÍBLE!', 'BRILLANTE', 'PRECISO'],

  // Textos de error
  FAIL_TEXTS: ['Casi... era ese.', 'Sigue intentando.', 'La memoria se entrena.', 'Muy cerca...'],

  // Tips que aparecen tras 3 fallos consecutivos
  TIPS: [
    'Los colores más brillantes suelen ser cyan o magenta puro.',
    'Intenta asociar cada color con una emoción o imagen.',
    'Escanea el patrón de izquierda a derecha, arriba a abajo.',
    'Los primeros colores en aparecer suelen ser los más importantes.',
    'Practica con niveles bajos para mejorar tu velocidad.'
  ],

  // Duración de animaciones en ms
  ANIM: {
    bootTotal:          2500,
    flashWhite:         150,
    cellAppear:         50,
    burstDuration:      1200,
    shakeDuration:      200,
    chromaAb:           300,
    levelIntro:         800,
    successCelebration: 1200
  }
};
