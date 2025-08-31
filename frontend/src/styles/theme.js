// 🎨 TEMA PERSONALIZADO PARA TRANSPORTAPP
// Este archivo centraliza todos los estilos, colores y variables del diseño

export const theme = {
  // 🌈 PALETA DE COLORES PRINCIPAL
  colors: {
    // Colores principales
    primary: {
      main: '#6366f1',        // Indigo vibrante
      light: '#818cf8',       // Indigo claro
      dark: '#4f46e5',        // Indigo oscuro
      50: '#eef2ff',
      100: '#e0e7ff',
      200: '#c7d2fe',
      300: '#a5b4fc',
      400: '#818cf8',
      500: '#6366f1',
      600: '#4f46e5',
      700: '#4338ca',
      800: '#3730a3',
      900: '#312e81',
    },
    
    // Colores secundarios
    secondary: {
      main: '#ec4899',        // Rosa vibrante
      light: '#f472b6',       // Rosa claro
      dark: '#db2777',        // Rosa oscuro
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
    },
    
    // Colores de acento
    accent: {
      main: '#f59e0b',        // Ámbar dorado
      light: '#fbbf24',       // Ámbar claro
      dark: '#d97706',        // Ámbar oscuro
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
    },
    
    // Colores de estado
    success: {
      main: '#10b981',        // Verde esmeralda
      light: '#34d399',
      dark: '#059669',
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981',
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
    },
    
    warning: {
      main: '#f59e0b',        // Ámbar
      light: '#fbbf24',
      dark: '#d97706',
    },
    
    error: {
      main: '#ef4444',        // Rojo vibrante
      light: '#f87171',
      dark: '#dc2626',
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    
    info: {
      main: '#06b6d4',        // Cian
      light: '#22d3ee',
      dark: '#0891b2',
      50: '#ecfeff',
      100: '#cffafe',
      200: '#a5f3fc',
      300: '#67e8f9',
      400: '#22d3ee',
      500: '#06b6d4',
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
    },
    
    // Colores neutros
    gray: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    
    // Colores base
    white: '#ffffff',
    black: '#0f172a',
  },
  
  // 🎭 GRADIENTES PERSONALIZADOS
  gradients: {
    primary: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
    secondary: 'linear-gradient(135deg, #f59e0b 0%, #10b981 100%)',
    dark: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
    light: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    sunset: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    ocean: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    forest: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    fire: 'linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)',
  },
  
  // 📝 TIPOGRAFÍA PERSONALIZADA
  typography: {
    fontFamily: {
      primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      secondary: 'Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      accent: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: 'JetBrains Mono, Fira Code, Consolas, Monaco, monospace',
    },
    
    fontSize: {
      xs: '0.75rem',      // 12px
      sm: '0.875rem',     // 14px
      base: '1rem',       // 16px
      lg: '1.125rem',     // 18px
      xl: '1.25rem',      // 20px
      '2xl': '1.5rem',    // 24px
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
      '5xl': '3rem',      // 48px
      '6xl': '3.75rem',   // 60px
      '7xl': '4.5rem',    // 72px
      '8xl': '6rem',      // 96px
      '9xl': '8rem',      // 128px
    },
    
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    },
    
    lineHeight: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },
    
    letterSpacing: {
      tighter: '-0.05em',
      tight: '-0.025em',
      normal: '0em',
      wide: '0.025em',
      wider: '0.05em',
      widest: '0.1em',
    },
  },
  
  // 📐 ESPACIADO SISTEMÁTICO
  spacing: {
    0: '0',
    px: '1px',
    0.5: '0.125rem',   // 2px
    1: '0.25rem',       // 4px
    1.5: '0.375rem',    // 6px
    2: '0.5rem',        // 8px
    2.5: '0.625rem',    // 10px
    3: '0.75rem',       // 12px
    3.5: '0.875rem',    // 14px
    4: '1rem',          // 16px
    5: '1.25rem',       // 20px
    6: '1.5rem',        // 24px
    7: '1.75rem',       // 28px
    8: '2rem',          // 32px
    9: '2.25rem',       // 36px
    10: '2.5rem',       // 40px
    11: '2.75rem',      // 44px
    12: '3rem',         // 48px
    14: '3.5rem',       // 56px
    16: '4rem',         // 64px
    20: '5rem',         // 80px
    24: '6rem',         // 96px
    28: '7rem',         // 112px
    32: '8rem',         // 128px
    36: '9rem',         // 144px
    40: '10rem',        // 160px
    44: '11rem',        // 176px
    48: '12rem',        // 192px
    52: '13rem',        // 208px
    56: '14rem',        // 224px
    60: '15rem',        // 240px
    64: '16rem',        // 256px
    72: '18rem',        // 288px
    80: '20rem',        // 320px
    96: '24rem',        // 384px
  },
  
  // 🔲 BORDES Y RADIOS PERSONALIZADOS
  borderRadius: {
    none: '0',
    sm: '0.125rem',     // 2px
    base: '0.25rem',    // 4px
    md: '0.375rem',     // 6px
    lg: '0.5rem',       // 8px
    xl: '0.75rem',      // 12px
    '2xl': '1rem',      // 16px
    '3xl': '1.5rem',    // 24px
    full: '9999px',
  },
  
  // 🌟 SOMBRAS MODERNAS
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    none: 'none',
    
    // Sombras coloridas
    primary: '0 10px 15px -3px rgba(99, 102, 241, 0.3), 0 4px 6px -2px rgba(99, 102, 241, 0.2)',
    secondary: '0 10px 15px -3px rgba(236, 72, 153, 0.3), 0 4px 6px -2px rgba(236, 72, 153, 0.2)',
    accent: '0 10px 15px -3px rgba(245, 158, 11, 0.3), 0 4px 6px -2px rgba(245, 158, 11, 0.2)',
  },
  
  // ⚡ TRANSICIONES SUAVES
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '350ms cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: '300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    elastic: '500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
  
  // 📱 BREAKPOINTS RESPONSIVE
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1280px',
    wide: '1536px',
  },
  
  // 🎯 Z-INDEX SISTEMÁTICO
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
    toast: 1080,
    overlay: 1090,
  },
  
  // 🎭 ANIMACIONES PERSONALIZADAS
  animations: {
    fadeIn: {
      from: { opacity: 0, transform: 'translateY(20px)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },
    slideIn: {
      from: { transform: 'translateX(-100%)' },
      to: { transform: 'translateX(0)' },
    },
    scaleIn: {
      from: { opacity: 0, transform: 'scale(0.9)' },
      to: { opacity: 1, transform: 'scale(1)' },
    },
    bounce: {
      from: { transform: 'translateY(0)' },
      to: { transform: 'translateY(-10px)' },
    },
    pulse: {
      from: { opacity: 1 },
      to: { opacity: 0.5 },
    },
    shimmer: {
      from: { backgroundPosition: '-200px 0' },
      to: { backgroundPosition: 'calc(200px + 100%) 0' },
    },
  },
  
  // 🎨 COMPONENTES ESPECÍFICOS
  components: {
    button: {
      primary: {
        background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
        color: '#ffffff',
        shadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)',
        hover: {
          transform: 'translateY(-2px)',
          shadow: '0 20px 25px -5px rgba(99, 102, 241, 0.3)',
        },
      },
      secondary: {
        background: 'rgba(255, 255, 255, 0.1)',
        color: '#ffffff',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        backdropFilter: 'blur(10px)',
        hover: {
          background: 'rgba(255, 255, 255, 0.2)',
          borderColor: 'rgba(255, 255, 255, 0.5)',
        },
      },
    },
    
    card: {
      background: '#ffffff',
      borderRadius: '1.5rem',
      shadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0',
      hover: {
        transform: 'translateY(-8px)',
        shadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
    },
    
    input: {
      background: '#ffffff',
      border: '2px solid #e2e8f0',
      borderRadius: '0.5rem',
      focus: {
        borderColor: '#6366f1',
        shadow: '0 0 0 3px rgba(99, 102, 241, 0.1)',
      },
    },
  },
};

// 🎨 FUNCIONES DE UTILIDAD PARA EL TEMA
export const themeUtils = {
  // Obtener color con opacidad
  getColorWithOpacity: (color, opacity) => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  },
  
  // Generar gradiente personalizado
  createGradient: (colors, direction = '135deg') => {
    return `linear-gradient(${direction}, ${colors.join(', ')})`;
  },
  
  // Obtener sombra con color
  getShadowWithColor: (shadow, color, opacity = 0.3) => {
    return shadow.replace('rgba(0, 0, 0, 0.1)', `rgba(${color}, ${opacity})`);
  },
  
  // Media queries responsive
  media: {
    mobile: `@media (max-width: ${theme.breakpoints.mobile})`,
    tablet: `@media (max-width: ${theme.breakpoints.tablet})`,
    desktop: `@media (max-width: ${theme.breakpoints.desktop})`,
    wide: `@media (max-width: ${theme.breakpoints.wide})`,
  },
};

export default theme;

