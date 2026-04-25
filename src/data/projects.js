// Projects / "Plates". Sizes available: 'feat' | 'tall' | 'wide' | 'small'
// 'feat' = large hero, 'tall' = portrait, 'wide' = banner, 'small' = compact.
//
// To use a real image, replace `image: null` with `image: '/images/foo.jpg'`
// (and put the file in /public/images/).

export const projectsLede =
  "A handful of pieces from the workbench - game engines, 3D, machine learning, low-level systems. Each one taught me something I didn't have before."

export const projects = [
  {
    plate: 'Prj. I',
    size: 'feat',
    title: 'Unity Game Project',
    tags: ['C#', 'Unity', 'Game Design'],
    description:
      'A game currently developement in Unity with C# — gameplay mechanics, player controls, scene management, and UI. Focus on modular code, clean architecture, and procedural generation.',
    meta: 'Personal',
    cta: 'view →',
    github: 'https://github.com/Fanto974/LXP_Project_2D',
    image: '../../../public/img/unity.png',
    pictogram: '❖',
    placeholderLabel: '// unity capture · pl. i'
  },
  {
    plate: 'Prj. II',
    size: 'tall',
    title: 'Blender draft',
    tags: ['Blender', '3D'],
    description:
      'Modeling, texturing, lighting, composition. Personal experiments in 3D.',
    meta: 'Personal',
    cta: 'view →',
    github: 'https://github.com/Fanto974',
    image: '../../../public/img/blender.png',
    pictogram: '◆',
    placeholderLabel: '// blender render · pl. ii'
  },
  {
    plate: 'Prj. III',
    size: 'wide',
    title: 'Python · ML & Conversational Agents',
    tags: ['Python', 'Machine Learning'],
    description:
      'Experiments in machine learning by trying to guess the categories of a game in steam base on a giant dataset with algorithm like KNN or LightGBM',
    meta: 'Academic',
    cta: 'read →',
    github: 'https://github.com/Fanto974/MachineLearningS5',
    image: null,
    pictogram: '◌',
    placeholderLabel: '// python · ml · pl. iii'
  }
]
