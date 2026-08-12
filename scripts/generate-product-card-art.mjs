import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = join(repoRoot, 'data.json');
const outputDir = join(repoRoot, 'assets', 'cards');

const visuals = {
  'chatgpt-plus': {
    colors: ['#071d20', '#0f766e', '#22d3ee'], mark: 'GPT', motif: 'nodes',
    kicker: 'IA AVANZADA', plan: 'CUENTA PRIVADA', highlight: 'IMÁGENES + ARCHIVOS',
    cardHighlights: ['Cuenta privada para uso personal', 'GPT-5.6 según disponibilidad*', 'Imágenes, archivos e investigación*']
  },
  'netflix-premium': {
    colors: ['#160507', '#991b1b', '#fb7185'], mark: 'N', motif: 'cinema',
    kicker: 'ENTRETENIMIENTO 4K', plan: 'PERFIL PRIVADO', highlight: 'ULTRA HD 4K',
    cardHighlights: ['Perfil independiente y personalizado', 'Calidad 4K en títulos compatibles', 'Recomendaciones solo para tu perfil']
  },
  'disney-star': {
    colors: ['#070d32', '#3730a3', '#38bdf8'], mark: 'D+', motif: 'orbit',
    kicker: 'SERIES + PELÍCULAS', plan: 'PERFIL COMBO', highlight: 'DISNEY · MARVEL · PIXAR',
    cardHighlights: ['Disney, Pixar, Marvel y Star Wars', 'Series, películas y entretenimiento', 'Perfil combo personalizable']
  },
  'perplexity-pro-1y': {
    colors: ['#061d1a', '#115e59', '#5eead4'], mark: 'P', motif: 'search',
    kicker: 'BÚSQUEDA CON IA', plan: '12 MESES PRO', highlight: 'RESPUESTAS CON FUENTES',
    cardHighlights: ['Respuestas respaldadas con fuentes', 'Búsqueda Pro y análisis de archivos', 'Acceso ampliado a modelos avanzados']
  },
  'gemini-pro-18m': {
    colors: ['#101349', '#4338ca', '#c084fc'], mark: '✦', motif: 'prism',
    kicker: 'IA MULTIMODAL', plan: '18 MESES', highlight: 'TEXTO · IMAGEN · CÓDIGO',
    cardHighlights: ['18 meses de acceso', 'Texto, imágenes y código', 'Integración con Workspace']
  },
  'capcut-6m-individual': {
    colors: ['#061923', '#0e7490', '#67e8f9'], mark: 'CC', motif: 'timeline',
    kicker: 'EDICIÓN DE VIDEO', plan: '6 MESES PRO', highlight: '4K SIN MARCA DE AGUA',
    cardHighlights: ['Exportación 4K y recursos premium', 'Subtítulos y edición asistida por IA', '6 meses Pro Individual']
  },
  'capcut-1m-pro-fw': {
    colors: ['#101827', '#334155', '#f8fafc'], mark: 'CC', motif: 'timeline',
    kicker: 'EDICIÓN DE VIDEO', plan: '1 MES + GARANTÍA', highlight: 'REPOSICIÓN INCLUIDA',
    cardHighlights: ['Reposición PassLink en vigencia', 'Exportación 4K y recursos premium', 'Herramientas Pro durante un mes']
  },
  'supergrok-3m': {
    colors: ['#050505', '#292524', '#a3e635'], mark: 'G', motif: 'signal',
    kicker: 'RAZONAMIENTO IA', plan: '3 MESES + GARANTÍA', highlight: 'DATOS EN TIEMPO REAL',
    cardHighlights: ['Acceso ampliado a modelos de Grok', 'Búsqueda actual y razonamiento', '3 meses con garantía PassLink']
  },
  'gamma-1m-ultra': {
    colors: ['#1d0a35', '#7e22ce', '#f0abfc'], mark: 'Γ', motif: 'slides',
    kicker: 'PRESENTACIONES CON IA', plan: '1 MES ULTRA', highlight: 'EXPORTA PPT + PDF',
    cardHighlights: ['Presentaciones y documentos con IA', 'Exportación sin marca a PPT y PDF', '1 mes del plan Ultra']
  },
  'spotify-3m': {
    colors: ['#041b11', '#15803d', '#4ade80'], mark: 'S', motif: 'audio',
    kicker: 'MÚSICA PREMIUM', plan: '3 MESES INDIVIDUAL', highlight: 'SIN ANUNCIOS + OFFLINE',
    cardHighlights: ['Música sin anuncios', 'Descargas para escuchar sin conexión', '3 meses Individual']
  },
  'youtube-premium-3m': {
    colors: ['#25070c', '#dc2626', '#fb7185'], mark: '▶', motif: 'cinema',
    kicker: 'VIDEO + MÚSICA', plan: '3 MESES', highlight: 'SIN ANUNCIOS + DESCARGAS',
    cardHighlights: ['Videos y música sin interrupciones', 'Descargas y reproducción en segundo plano', 'YouTube Music Premium incluido']
  },
  'youtube-premium-6m': {
    colors: ['#1f0710', '#be123c', '#fda4af'], mark: '▶', motif: 'cinema',
    kicker: 'VIDEO + MÚSICA', plan: '6 MESES · MEJOR VALOR', highlight: 'AHORRA S/ 15',
    cardHighlights: ['Ahorra S/ 15', 'Descargas y reproducción en segundo plano', 'YouTube Music Premium incluido']
  },
  'prime-video-1m': {
    colors: ['#031d32', '#0369a1', '#7dd3fc'], mark: 'P▶', motif: 'cinema',
    kicker: 'STREAMING PREMIUM', plan: '1 MES', highlight: 'ORIGINALS + DESCARGAS',
    cardHighlights: ['Amazon Originals y cine por streaming', 'Descargas en títulos compatibles', 'Perfil privado por 30 días']
  },
  'coursera-plus-12m': {
    colors: ['#061a46', '#1d4ed8', '#93c5fd'], mark: 'C', motif: 'education',
    kicker: 'APRENDE + CERTIFICA', plan: '12 MESES PLUS', highlight: 'CURSOS + CERTIFICADOS',
    cardHighlights: ['Más de 10 mil cursos incluidos', 'Certificados en cursos completados', '12 meses de acceso Plus']
  },
  'duolingo-super-1m': {
    colors: ['#102304', '#4d7c0f', '#bef264'], mark: 'DUO', motif: 'education',
    kicker: 'IDIOMAS SIN PAUSAS', plan: '1 MES SUPER', highlight: 'SIN ANUNCIOS',
    cardHighlights: ['Lecciones sin anuncios ni pausas', 'Corazones ilimitados para practicar', 'Repaso personalizado de errores']
  },
  'adobe-cc-30d-nw': {
    colors: ['#2a0710', '#be123c', '#fb7185'], mark: 'CC', motif: 'design',
    kicker: 'CREATIVE CLOUD', plan: '30 DÍAS', highlight: 'PHOTOSHOP · PREMIERE',
    cardHighlights: ['Todas las apps Creative Cloud', 'Photoshop, Illustrator y Premiere', '30 días · sin garantía']
  },
  'adobe-cc-1m-fw': {
    colors: ['#2c0a16', '#e11d48', '#fda4af'], mark: 'CC', motif: 'design',
    kicker: 'CREATIVE CLOUD', plan: '1 MES + GARANTÍA', highlight: 'TODAS LAS APPS',
    cardHighlights: ['Todas las apps Creative Cloud', 'Garantía y reposición incluidas', 'Uso en escritorio y web']
  },
  'photoshop-web-6m': {
    colors: ['#031c34', '#0369a1', '#38bdf8'], mark: 'Ps', motif: 'design',
    kicker: 'EDICIÓN EN NAVEGADOR', plan: '6 MESES', highlight: 'RELLENO GENERATIVO',
    cardHighlights: ['Edición desde el navegador', 'Relleno generativo con IA', '6 meses sin instalación']
  },
  'spotify-6m': {
    colors: ['#04170e', '#166534', '#86efac'], mark: 'S', motif: 'audio',
    kicker: 'MÚSICA PREMIUM', plan: '6 MESES INDIVIDUAL', highlight: 'SIN ANUNCIOS + OFFLINE',
    cardHighlights: ['Música sin anuncios', 'Descargas para escuchar sin conexión', '6 meses Individual']
  },
  'notion-business-6m': {
    colors: ['#111827', '#374151', '#e5e7eb'], mark: 'N', motif: 'workspace',
    kicker: 'WORKSPACE PARA EQUIPOS', plan: '6 MESES BUSINESS', highlight: 'PÁGINAS ILIMITADAS',
    cardHighlights: ['Docs, proyectos, wikis y bases', 'Teamspaces privados y permisos', '6 meses Business']
  },
  'notion-business-12m': {
    colors: ['#0f172a', '#475569', '#f8fafc'], mark: 'N', motif: 'workspace',
    kicker: 'WORKSPACE PARA EQUIPOS', plan: '12 MESES BUSINESS', highlight: 'HISTORIAL AMPLIADO',
    cardHighlights: ['Docs, proyectos, wikis y bases', 'Permisos y espacios privados', '12 meses Business']
  },
  'surfshark-2m': {
    colors: ['#041f24', '#0f766e', '#5eead4'], mark: 'S', motif: 'shield',
    kicker: 'PRIVACIDAD EN LÍNEA', plan: '2 MESES', highlight: 'DISPOSITIVOS ILIMITADOS',
    cardHighlights: ['Dispositivos ilimitados', 'Navegación cifrada y privada', 'Código por 2 meses']
  },
  'crunchyroll-megafan-1m': {
    colors: ['#2b1204', '#ea580c', '#fdba74'], mark: 'CR', motif: 'orbit',
    kicker: 'ANIME PREMIUM', plan: '1 MES MEGA FAN', highlight: '4 PANTALLAS + OFFLINE',
    cardHighlights: ['Anime sin anuncios en calidad HD', 'Hasta cuatro dispositivos', 'Descargas para ver sin conexión']
  },
  'genie-ai-pro-1m': {
    colors: ['#11104b', '#4f46e5', '#a5b4fc'], mark: 'G', motif: 'nodes',
    kicker: 'ASISTENTE CON IA', plan: '1 MES PRO', highlight: 'MODELOS AVANZADOS',
    cardHighlights: ['Chat multimodelo para trabajo y estudio', 'Búsqueda y análisis de documentos', 'Generación y edición de imágenes']
  },
  'lovable-pro-1m': {
    colors: ['#3b0827', '#db2777', '#f9a8d4'], mark: '♥', motif: 'code',
    kicker: 'CREA APPS CON IA', plan: '1 MES', highlight: 'PROMPT → APP PUBLICADA',
    cardHighlights: ['Crea apps y sitios con prompts', 'Edición visual y código generado', 'Sincronización con GitHub']
  },
  'cursor-pro-1m': {
    colors: ['#080b17', '#312e81', '#a5b4fc'], mark: '>_', motif: 'code',
    kicker: 'CÓDIGO CON IA', plan: '1 MES PRO', highlight: 'AGENTES + AUTOCOMPLETADO',
    cardHighlights: ['Editor basado en VS Code con agentes', 'Autocompletado de código avanzado', 'Uso de agentes según el plan']
  },
  'figma-pro-1m': {
    colors: ['#271008', '#c2410c', '#fbbf24'], mark: 'F', motif: 'design',
    kicker: 'DISEÑO COLABORATIVO', plan: '1 MES PRO', highlight: 'UI/UX + PROTOTIPOS',
    cardHighlights: ['Diseño UI/UX colaborativo', 'Prototipado y Dev Mode avanzados', 'Bibliotecas compartidas de equipo']
  },
  'microsoft-365-premium': {
    colors: ['#071a30', '#2563eb', '#60a5fa'], mark: '365', motif: 'workspace',
    kicker: 'PRODUCTIVIDAD COMPLETA', plan: '12 MESES', highlight: 'OFFICE + 1 TB',
    cardHighlights: ['Word, Excel, PowerPoint y Outlook', 'Almacenamiento según el plan', '12 meses con garantía PassLink']
  },
  'linkedin-premium': {
    colors: ['#041c2c', '#0a66c2', '#7dd3fc'], mark: 'in', motif: 'network',
    kicker: 'IMPULSA TU CARRERA', plan: 'PREMIUM CAREER', highlight: 'INMAIL + LEARNING',
    cardHighlights: ['Mensajes InMail a reclutadores', 'LinkedIn Learning incluido', 'Ve quién visitó tu perfil']
  },
  'google-ai-pro-12m': {
    colors: ['#092047', '#2563eb', '#facc15'], mark: 'G', motif: 'prism',
    kicker: 'IA + ALMACENAMIENTO', plan: '12 MESES', highlight: 'GEMINI + 2 TB',
    cardHighlights: ['Gemini y límites de uso ampliados', 'Integración con Gmail y Docs', 'Almacenamiento según el plan']
  },
  'n8n-starter-12m': {
    colors: ['#2a0d10', '#ea580c', '#fdba74'], mark: 'n8n', motif: 'network',
    kicker: 'AUTOMATIZACIÓN', plan: '12 MESES STARTER', highlight: 'WORKFLOWS ENTRE APPS',
    cardHighlights: ['Automatiza procesos entre tus apps', 'Flujos con código y herramientas IA', '12 meses del plan Starter']
  },
  'elevenlabs-creator-12m': {
    colors: ['#111111', '#404040', '#fafafa'], mark: '11', motif: 'audio',
    kicker: 'VOCES CON IA', plan: '12 MESES CREATOR', highlight: 'CLONACIÓN + 30 IDIOMAS',
    cardHighlights: ['Voz profesional desde texto', 'Clonación de tu propia voz', 'Texto a voz multilingüe']
  },
  'supabase-pro-12m': {
    colors: ['#05261b', '#059669', '#6ee7b7'], mark: 'S', motif: 'cloud',
    kicker: 'BACKEND CLOUD', plan: '12 MESES PRO', highlight: 'POSTGRES + AUTH + STORAGE',
    cardHighlights: ['Postgres dedicado y copias diarias', 'Auth, Storage y funciones Edge', '12 meses del plan Pro']
  },
  'gamma-pro-12m': {
    colors: ['#19072e', '#9333ea', '#d8b4fe'], mark: 'Γ', motif: 'slides',
    kicker: 'PRESENTACIONES CON IA', plan: '12 MESES PRO', highlight: 'PPT + PDF SIN MARCA',
    cardHighlights: ['Presentaciones generadas con IA', 'Exporta a PowerPoint y PDF', '12 meses sin marca de agua']
  },
  'railway-hobby-12m': {
    colors: ['#101010', '#3f3f46', '#e4e4e7'], mark: 'R', motif: 'cloud',
    kicker: 'HOSTING PARA DEVS', plan: '12 MESES HOBBY', highlight: 'DEPLOY DESDE GITHUB',
    cardHighlights: ['Despliegue directo desde repositorios', 'Apps y bases de datos en la nube', 'Consumo sujeto al plan Hobby']
  },
  'magic-patterns-pro': {
    colors: ['#23083a', '#7c3aed', '#f0abfc'], mark: 'M', motif: 'design',
    kicker: 'UI GENERADA CON IA', plan: 'PLAN PRO', highlight: 'EXPORTA REACT',
    cardHighlights: ['Prototipos de interfaz con IA', 'Descarga y sincronía con GitHub', 'Exportación a Figma']
  },
  'gumloop-pro-12m': {
    colors: ['#261003', '#d97706', '#fde68a'], mark: 'G', motif: 'network',
    kicker: 'AGENTES + AUTOMATIZACIÓN', plan: '12 MESES PRO', highlight: 'CONECTA APPS SIN CÓDIGO',
    cardHighlights: ['Automatiza tareas con agentes IA', 'Conecta aplicaciones y datos', '12 meses del plan Pro']
  },
  'chatprd-pro-12m': {
    colors: ['#082f35', '#0891b2', '#67e8f9'], mark: 'PRD', motif: 'workspace',
    kicker: 'PRODUCT MANAGEMENT', plan: '12 MESES PRO', highlight: 'PRDs + COACHING IA',
    cardHighlights: ['PRDs y especificaciones con IA', 'Plantillas y proyectos con contexto', '12 meses del plan Pro']
  },
  'factory-pro-12m': {
    colors: ['#111827', '#4f46e5', '#c4b5fd'], mark: 'F', motif: 'code',
    kicker: 'AGENTES DE CÓDIGO', plan: '12 MESES PRO', highlight: 'AUTOMATIZA DESARROLLO',
    cardHighlights: ['Agentes de desarrollo', 'Tareas locales y en segundo plano', 'Uso medido según el plan Pro']
  }
};

function escapeXml(value) {
  return String(value).replace(/[<>&"']/g, character => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;'
  })[character]);
}

function titleLines(name) {
  const clean = name.replace(/\s+—\s+/g, ' · ');
  const words = clean.split(/\s+/);
  const lines = [''];
  for (const word of words) {
    const current = lines.at(-1);
    if (!current || `${current} ${word}`.length <= 21) lines[lines.length - 1] = current ? `${current} ${word}` : word;
    else if (lines.length < 2) lines.push(word);
    else lines[1] += ` ${word}`;
  }
  return lines;
}

function titleSize(lines) {
  const longest = Math.max(...lines.map(line => line.length));
  if (longest <= 13) return 45;
  if (longest <= 18) return 38;
  if (longest <= 24) return 32;
  return 28;
}

function motifMarkup(motif) {
  const common = `fill="none" stroke="url(#accentStroke)" stroke-width="3" opacity=".22"`;
  const motifs = {
    nodes: `<g ${common}><path d="M360 72L450 122L550 70M390 220L470 170L575 230M450 122L470 170"/><circle cx="360" cy="72" r="8"/><circle cx="450" cy="122" r="11"/><circle cx="550" cy="70" r="7"/><circle cx="390" cy="220" r="7"/><circle cx="470" cy="170" r="9"/><circle cx="575" cy="230" r="10"/></g>`,
    cinema: `<g ${common}><rect x="358" y="66" width="250" height="205" rx="36"/><path d="M420 92v154M547 92v154M358 120h250M358 218h250"/><path d="M460 134l78 39-78 39z" fill="url(#accentStroke)" stroke="none" opacity=".55"/></g>`,
    orbit: `<g ${common}><ellipse cx="495" cy="165" rx="145" ry="62" transform="rotate(-22 495 165)"/><ellipse cx="495" cy="165" rx="112" ry="142" transform="rotate(35 495 165)"/><circle cx="586" cy="90" r="13" fill="url(#accentStroke)" stroke="none"/><circle cx="390" cy="224" r="8" fill="url(#accentStroke)" stroke="none"/></g>`,
    search: `<g ${common}><circle cx="470" cy="145" r="82"/><path d="M530 205l78 78M390 145h160M470 65v160"/><circle cx="470" cy="145" r="28"/></g>`,
    prism: `<g ${common}><path d="M474 42l136 230H338z"/><path d="M474 42v230M338 272l136-94 136 94"/><circle cx="474" cy="178" r="42" fill="url(#accentStroke)" stroke="none" opacity=".25"/></g>`,
    timeline: `<g ${common}><path d="M350 86h240M350 154h240M350 222h240"/><rect x="378" y="64" width="62" height="44" rx="12"/><rect x="482" y="132" width="82" height="44" rx="12"/><rect x="412" y="200" width="104" height="44" rx="12"/></g>`,
    signal: `<g ${common}><path d="M360 234c48-112 92-112 132 0s84 112 130 0"/><path d="M360 178c48-112 92-112 132 0s84 112 130 0"/><circle cx="490" cy="150" r="75"/></g>`,
    slides: `<g ${common}><rect x="350" y="64" width="250" height="172" rx="24"/><path d="M382 102h96M382 130h70M382 184l52-36 42 22 62-58 40 34"/><path d="M430 236v42M520 236v42M404 278h142"/></g>`,
    audio: `<g ${common}>${[0,1,2,3,4,5,6].map((_,i)=>`<rect x="${362+i*36}" y="${112-(i%3)*24}" width="18" height="${105+(i%3)*48}" rx="9"/>`).join('')}<path d="M350 270c74-30 160-30 258 0"/></g>`,
    education: `<g ${common}><path d="M350 88c56-18 106-4 144 30v150c-38-34-88-48-144-30zM638 88c-56-18-106-4-144 30v150c38-34 88-48 144-30z"/><path d="M494 118v150"/></g>`,
    design: `<g ${common}><rect x="356" y="66" width="238" height="198" rx="30"/><circle cx="406" cy="116" r="25"/><path d="M456 96h104M456 132h72M392 204c50-68 94-68 136 0M528 204l42-52"/><circle cx="392" cy="204" r="7" fill="url(#accentStroke)" stroke="none"/><circle cx="528" cy="204" r="7" fill="url(#accentStroke)" stroke="none"/></g>`,
    workspace: `<g ${common}><rect x="352" y="66" width="116" height="88" rx="20"/><rect x="482" y="66" width="116" height="88" rx="20"/><rect x="352" y="168" width="246" height="94" rx="20"/><path d="M380 100h60M510 100h60M382 204h160M382 228h110"/></g>`,
    shield: `<g ${common}><path d="M488 48l126 44v82c0 82-48 128-126 164-78-36-126-82-126-164V92z"/><path d="M432 182l38 38 78-88" stroke-width="10"/></g>`,
    code: `<g ${common}><rect x="346" y="62" width="262" height="210" rx="26"/><path d="M378 112l42 38-42 38M466 198l44-96M550 112l42 38-42 38"/><path d="M378 232h138"/></g>`,
    network: `<g ${common}><circle cx="482" cy="162" r="42"/><circle cx="374" cy="94" r="24"/><circle cx="596" cy="90" r="28"/><circle cx="608" cy="244" r="22"/><circle cx="366" cy="242" r="27"/><path d="M400 108l48 32M518 136l52-30M514 190l70 40M448 190l-58 36"/></g>`,
    cloud: `<g ${common}><path d="M392 236h170c52 0 66-70 24-94-8-62-92-80-126-32-58-20-96 34-68 74-34 18-28 52 0 52z"/><path d="M436 254v42M500 254v42M564 254v42"/></g>`
  };
  return motifs[motif] || motifs.nodes;
}

function renderSvg(product, visual) {
  const lines = titleLines(product.name);
  const fontSize = titleSize(lines);
  const titleMarkup = lines.map((line, index) =>
    `<text x="38" y="${151 + index * (fontSize + 7)}" font-size="${fontSize}" font-weight="850" fill="#fff">${escapeXml(line)}</text>`
  ).join('');
  const planWidth = Math.min(250, Math.max(118, visual.plan.length * 8.1 + 34));
  const planX = 610 - planWidth;
  const markSize = visual.mark.length >= 3 ? 42 : 58;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(product.name)} — ${escapeXml(visual.plan)}</title>
  <desc id="desc">Miniatura promocional de PassLink. ${escapeXml(visual.highlight)}.</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${visual.colors[0]}"/><stop offset=".58" stop-color="${visual.colors[1]}"/><stop offset="1" stop-color="${visual.colors[0]}"/></linearGradient>
    <linearGradient id="accentStroke" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${visual.colors[2]}"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="${visual.colors[2]}" stop-opacity=".58"/><stop offset="1" stop-color="${visual.colors[2]}" stop-opacity="0"/></radialGradient>
    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity=".42"/></filter>
    <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0v28" fill="none" stroke="#fff" stroke-opacity=".045"/></pattern>
  </defs>
  <rect width="640" height="400" rx="30" fill="url(#bg)"/>
  <rect width="640" height="400" rx="30" fill="url(#grid)"/>
  <circle cx="526" cy="146" r="230" fill="url(#glow)" opacity=".64"/>
  ${motifMarkup(visual.motif)}
  <g font-family="Inter,Segoe UI,Arial,sans-serif">
    <g transform="translate(38 28)">
      <rect width="150" height="28" rx="14" fill="#030712" fill-opacity=".36" stroke="#fff" stroke-opacity=".16"/>
      <circle cx="17" cy="14" r="5" fill="${visual.colors[2]}"/>
      <text x="31" y="18.5" font-size="11" font-weight="800" letter-spacing="1.6" fill="#fff" fill-opacity=".82">PASSLINK SELECT</text>
    </g>
    <g transform="translate(${planX} 28)">
      <rect width="${planWidth}" height="30" rx="15" fill="#fff" fill-opacity=".13" stroke="#fff" stroke-opacity=".24"/>
      <text x="${planWidth / 2}" y="19.5" text-anchor="middle" font-size="11" font-weight="850" letter-spacing="1.1" fill="#fff">${escapeXml(visual.plan)}</text>
    </g>
    <text x="38" y="108" font-size="13" font-weight="800" letter-spacing="2.2" fill="${visual.colors[2]}">${escapeXml(visual.kicker)}</text>
    ${titleMarkup}
    <g transform="translate(438 116)" filter="url(#shadow)">
      <rect width="150" height="150" rx="42" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".28"/>
      <rect x="12" y="12" width="126" height="126" rx="34" fill="#020617" fill-opacity=".36"/>
      <text x="75" y="94" text-anchor="middle" font-size="${markSize}" font-weight="900" letter-spacing="-2" fill="#fff">${escapeXml(visual.mark)}</text>
    </g>
    <g transform="translate(38 292)">
      <rect width="354" height="52" rx="18" fill="#020617" fill-opacity=".48" stroke="#fff" stroke-opacity=".15"/>
      <circle cx="28" cy="26" r="11" fill="${visual.colors[2]}" fill-opacity=".22" stroke="${visual.colors[2]}"/>
      <path d="M23 26l4 4 7-9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="49" y="31" font-size="13" font-weight="850" letter-spacing=".8" fill="#fff">${escapeXml(visual.highlight)}</text>
    </g>
    <text x="604" y="365" text-anchor="end" font-size="10" font-weight="750" letter-spacing="1.4" fill="#fff" fill-opacity=".45">PASSLINK LATAM</text>
  </g>
  <path d="M0 360C150 315 294 395 440 352S640 326 640 326V400H0z" fill="#020617" opacity=".16"/>
</svg>`;
}

const data = JSON.parse(await readFile(dataPath, 'utf8'));
data.version = 'v4';
const ids = data.products.map(product => product.id);
const missing = ids.filter(id => !visuals[id]);
const extra = Object.keys(visuals).filter(id => !ids.includes(id));
if (missing.length || extra.length) {
  throw new Error(`Configuración visual desalineada. Faltan: ${missing.join(', ') || 'ninguno'}. Sobran: ${extra.join(', ') || 'ninguno'}.`);
}

await mkdir(outputDir, { recursive: true });
for (const product of data.products) {
  const visual = visuals[product.id];
  await writeFile(join(outputDir, `${product.id}.svg`), renderSvg(product, visual), 'utf8');
  product.cardImageUrl = `assets/cards/${product.id}.svg`;
  product.cardHighlights = visual.cardHighlights;
}

if (process.argv.includes('--update-data')) {
  await writeFile(dataPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

console.log(`Generadas ${data.products.length} miniaturas en assets/cards.`);
if (process.argv.includes('--update-data')) console.log('data.json actualizado con cardImageUrl y cardHighlights.');
