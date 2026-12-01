export const INSTAGRAM_HANDLE = 'wouldbymarty';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

export const SITE_TAGLINE = "If they don't find you handsome, they should at least find you handy";

export interface WorkshopTool {
  id: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  features: string[];
  url: string;
  repoUrl?: string;
}

export const TOOLS_EYEBROW = 'Shop utilities';
export const TOOLS_HEADING = 'Tools';
export const TOOLS_INTRO =
  "Woodworking apps and utilities I'm building for the bench and lathe—made to run right in your browser, even offline in the shop.";

export const WORKSHOP_TOOLS: WorkshopTool[] = [
  {
    id: 'segmentor',
    name: 'Segmentor',
    category: 'Woodturning studio',
    status: 'Web App · PWA',
    summary:
      'Design closed-segment, open-segment, and stave woodturned bowls and vases from any profile—with live 3D previews, wall-safety checks, kerf-accurate cut sheets, and 1:1 printable shop templates.',
    features: ['Closed & open rings', 'Stave vessels', 'Live 3D preview', 'Kerf-accurate cut sheets'],
    url: 'https://segmentor.wouldbymarty.com/',
    repoUrl: 'https://github.com/mkokes/segmentor',
  },
  {
    id: 'fretamaton',
    name: 'Fretomaton',
    category: 'Luthier template builder',
    status: 'Web App · PWA',
    summary:
      'Generate 1:1 printable fretboard layout templates and bridge compensation specs for guitars, basses, and ukuleles—with custom scale lengths, string spacing, and print calibration.',
    features: ['1:1 print templates', 'Bridge compensation', 'Gauge presets', 'Inches & mm'],
    url: 'https://fretamaton.wouldbymarty.com/',
    repoUrl: 'https://github.com/mkokes/Fretomaton',
  },
  {
    id: 'hexcalculator',
    name: 'HexCalc',
    category: 'Tabletop layout planner',
    status: 'Web App · PWA',
    summary:
      'Plan hexagonal wood tabletop patterns and epoxy pour volumes—with live SVG pattern diagrams, exact tile counts, waste estimates, and metric or imperial units.',
    features: ['Hex pattern diagram', 'Epoxy volume calc', 'Tile & board counts', 'Imperial & metric'],
    url: 'https://hexcalculator.wouldbymarty.com/',
    repoUrl: 'https://github.com/mkokes/hexcalculator',
  },
];

export const ABOUT_HEADING = 'About the maker';
export const ABOUT_PARAGRAPHS = [
  'Hi, I’m Marty. I have an affliction which you might describe as diarrhea of the hobbies. Right now that hobby is woodworking, I wanted to make my own ukulele, I did that and it turns out there are other things you can make out of wood too, so I kept going.',
  'Some builds are for the people closest to me, like a side table for my wife with legs cut from 2x4s and an elm top with a jatoba and aspen stripe. Some are rescues, like an antique oak table and a sewing table, brought back to life. And some are just to see if I can, like a water bottle glued up from wedges of aspen, maple, mahogany and walnut.',
  'Everything here is made by hand, one piece at a time. Follow along on Instagram to see what’s on the workbench next.',
];
