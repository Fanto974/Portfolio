// Tabs configuration — order matters (top to bottom on the side of the notebook)
// Each tab has a target page id, a roman numeral, and an accent color name
// matching the CSS variables (--copper, --burgundy, --moss, --gold, --ink-faint)

export const tabs = [
  { id: 'about',       label: 'Introduction', roman: 'I',   color: 'copper' },
  { id: 'journey',     label: 'Field Notes',  roman: 'II',  color: 'burgundy' },
  { id: 'projects',    label: 'Projects',       roman: 'III', color: 'moss' },
  { id: 'instruments', label: 'Instruments',  roman: 'IV',  color: 'gold' },
  { id: 'contact',     label: 'Contact',     roman: 'V',   color: 'ink' }
]
