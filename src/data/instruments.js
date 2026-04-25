// Skills, grouped. Each group has a heading, subtitle, and list of items.

export const instrumentsLede =
  'The languages, tools, and habits of mind I work with day to day.'

export const instrumentGroups = [
  {
    heading: 'Languages',
    sub: 'written, daily',
    items: [
      { name: 'C',          desc: 'Data structures, path-finding, memory discipline.' },
      { name: 'Python',     desc: 'Games, chatbots, machine learning experiments.' },
      { name: 'Java',       desc: 'Object-oriented programming, multithreading.' },
      { name: 'C#',         desc: 'Game development inside Unity.' },
      { name: 'JavaScript', desc: 'Frontend and backend.' }
    ]
  },
  {
    heading: 'Web & Data',
    sub: 'interfaces',
    items: [
      { name: 'Vue.js',           desc: 'Component-driven frontend applications.' },
      { name: 'HTML & CSS',       desc: 'Markup & styling.' },
      { name: 'Node.js / Express',desc: 'REST APIs, server logic, Swagger.' },
      { name: 'SQL & MySQL',      desc: 'Schemas, queries, relational design.' }
    ]
  },
  {
    heading: 'Engineering',
    sub: 'design & collaboration',
    items: [
      { name: 'UML modelling',  desc: 'Class, sequence, use-case diagrams.' },
      { name: 'Git & GitHub',   desc: 'Versioning, branching, code review.' },
      { name: 'Networking',     desc: 'Cisco NetAcad - protocols, cybersecurity.' },
      { name: 'Self-hosting',   desc: 'Sys & network admin via Club-Rézo.' }
    ]
  },
  {
    heading: 'Languages spoken',
    sub: 'human protocols',
    items: [
      { name: 'French',  desc: 'Native.' },
      { name: 'English', desc: 'Fluent - TOEIC 940/990.' }
    ]
  }
]

// Off-the-desk interests, shown as a strip below the instruments
export const interests = [
  'Reading',
  'Piano',
  'Climbing',
  'Sailing',
  'Gaming',
]
