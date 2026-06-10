// ============================================================================
//  EDIT EVERYTHING HERE.
//  All text, captions and media paths for the whole site live in this file.
//  Media files live in /public/assets/... — just drop your real files into the
//  matching folders using the exact filenames referenced below.
// ============================================================================

export const profile = {
  name: 'Aaditya Nanduri',
  role: 'Game Designer',
  // Skills shown as animated tags in the hero (from the brief)
  skills: [
    '3D Artist · Maya & Blender',
    '2D Animation · After Effects, Premiere Pro, Animate CC',
    'Concept Artist',
    'Level Design',
    'Unreal Engine',
  ],
  education: {
    line1: '2nd Year · Bachelor’s in Game Design',
    line2: 'Ecole Intuit Lab, New Delhi',
  },
  // Placeholder intro — replace with your own words later.
  intro:
    'I’m a second-year Game Design student building toward a career in AAA and indie studios. ' +
    'I work across the full art pipeline — from 3D modelling and rigging to 2D animation, ' +
    'concept art and level design. This portfolio is a snapshot of the worlds and characters ' +
    'I’ve been building while I learn. (Placeholder text — swap in your own story here.)',
  contact: {
    email: 'aadityananduri2005@gmail.com',
    phone: '+91 7680042624',
  },
}

// Skill badges — each discipline + the tools you use. Edit / reorder freely.
export const skills = [
  { icon: '🧊', name: '3D Modelling & Sculpting', tools: 'Maya · Blender' },
  { icon: '🎞️', name: '2D Animation & Motion', tools: 'After Effects · Premiere · Animate CC' },
  { icon: '🎨', name: 'Concept Art', tools: 'Characters · Environments' },
  { icon: '🗺️', name: 'Level Design', tools: 'Blockout · Flow · Pacing' },
  { icon: '🎮', name: 'Game Engines', tools: 'Unreal Engine' },
]

// Each "project" is either:
//   type: 'video'   -> { src, poster? }
//   type: 'gallery' -> { images: [ ...paths ] }
// blurb = a short placeholder paragraph you'll later overwrite with your real notes.

export const sections = [
  {
    id: '3d',
    kicker: '01',
    title: '3D Art',
    subtitle: 'Modelling, sculpting & mapping in Maya and Blender.',
    projects: [
      {
        id: 'car-model',
        title: 'Car Model',
        // Streamed from Google Drive (file is too large to host directly).
        // To swap the video: replace the FILE_ID in this /preview URL, or change
        // type back to 'video' and point src at a file in /public/assets/3d/car/.
        type: 'embed',
        embedUrl: 'https://drive.google.com/file/d/1DOpkOs0BZQQlTc5JeqM7gYAM2h5s5AKn/preview',
        blurb:
          'This car model was inspired by the [[Batmobile]] from [[The Dark Knight]], so I wanted ' +
          'the design to feel heavy, intimidating, and built for speed rather than just looking ' +
          'like a standard vehicle.\n\n' +
          'I added a custom boost section to push the silhouette toward something more powerful ' +
          'and cinematic. The full model was created in [[Maya]], with most of the focus going ' +
          'into shape language, presence, and giving the body a stronger performance feel.',
      },
      {
        id: 'dragon-model',
        title: 'Dragon Model',
        type: 'gallery',
        images: [
          '/assets/3d/dragon/dragon-1.jpg',
          '/assets/3d/dragon/dragon-2.jpg',
          '/assets/3d/dragon/dragon-3.jpg',
        ],
        blurb:
          'This dragon model was inspired by the creatures from [[Game of Thrones]], but I wanted ' +
          'to ground it in believable anatomy instead of relying only on fantasy shapes. I spent ' +
          'time studying animal anatomy and bone structure so the body would feel convincing from ' +
          'the inside out.\n\n' +
          'The model was developed in [[Maya]] and [[ZBrush]], combining structural work with ' +
          'creature sculpting. Going forward, I want to push the texturing much further and bring ' +
          'in a stronger level of photorealism across the skin, surface breakup, and material detail.',
      },
      {
        id: 'dragon-skeleton',
        title: 'Dragon Skeleton',
        type: 'gallery',
        images: [
          '/assets/3d/dragon-skeleton/skeleton-1.jpg',
          '/assets/3d/dragon-skeleton/skeleton-2.jpg',
          '/assets/3d/dragon-skeleton/skeleton-3.jpg',
        ],
        blurb:
          'This dragon skeleton was built as a detailed bone study inspired by museum figures and ' +
          'display skeletons. The goal was to understand how the internal structure could support ' +
          'a believable fantasy creature.\n\n' +
          'I created it in [[Maya]] and [[ZBrush]], focusing on proportion, rhythm in the bones, ' +
          'and the way the full framework would suggest weight, movement, and anatomical logic.',
      },
      {
        id: 'truck-model',
        title: 'Truck Model — UV Mapping',
        type: 'gallery',
        images: [
          '/assets/3d/truck/truck-1.jpeg',
          '/assets/3d/truck/truck-2.jpeg',
        ],
        blurb:
          'This truck project started as a class assignment where the base model was already ' +
          'provided, and my task was to handle the mapping, shading, and texturing work.\n\n' +
          'I focused on giving the asset a more believable finish through realistic lighting, ' +
          'stronger material definition, and extra detailing on the tires so the final result ' +
          'felt more grounded and production-ready.',
      },
      {
        id: 'farm-pig',
        title: 'Farm Pig',
        type: 'gallery',
        images: [
          '/assets/3d/pig/pig-1.jpeg',
          '/assets/3d/pig/pig-2.jpeg',
        ],
        blurb:
          'This farm pig was created during a game hackathon, so the process had to be fast, ' +
          'practical, and clear enough to work inside a game pipeline.\n\n' +
          'Even with the short timeline, I wanted the character to keep a playful personality ' +
          'through simple forms and an approachable silhouette that would fit naturally into a game world.',
      },
    ],
  },
  {
    id: '2d',
    kicker: '02',
    title: '2D Art & Motion',
    subtitle: 'Concept art, level design and animation.',
    projects: [
      {
        id: 'concept-art',
        title: 'Concept Art',
        type: 'gallery',
        images: ['/assets/2d/concept/concept.jpeg'],
        blurb:
          'This concept art is built around a story where the current world has gone extinct and ' +
          'a new [[forest age]] has taken over. Nature has returned at full scale, but fragments ' +
          'of old civilisation and war still remain.\n\n' +
          'In this world, old [[weapon technology]] survives and is reused by new humans in their ' +
          'conflicts. Over time, those machines become fused with animals, creating a setting that ' +
          'mixes wilderness, violence, and forgotten technology into one visual language.',
      },
      {
        id: 'level-design',
        title: 'Level Design',
        type: 'gallery',
        images: ['/assets/2d/level-design/level.png'],
        blurb:
          'This level design is based on a [[futuristic alien pub]] set inside a space game. I ' +
          'imagined it as a social location with a strange atmosphere, layered spaces, and enough ' +
          'environmental detail to feel like a lived-in destination.\n\n' +
          'The gameplay idea is that characters enter the pub and complete objectives within it, ' +
          'so the space needed to support both mood and mission flow while still feeling distinctly alien.',
      },
      {
        id: 'animation',
        title: 'Animation',
        // Streamed from Google Drive. To swap, replace the FILE_ID in this /preview URL.
        type: 'embed',
        embedUrl: 'https://drive.google.com/file/d/182rAtlkbo92qCq_olCd7qc_wW1CFx0AH/preview',
        blurb:
          'This animation began as a classroom assignment where we had to build a story around a ' +
          'randomly drawn character. My version followed a [[junk robot]] and turned that starting ' +
          'prompt into something more emotional and character-driven.\n\n' +
          'The short film tells the story of the robot helping and entertaining a lonely missing ' +
          'girl, using small actions and visual moments to build warmth, empathy, and a sense of connection.',
      },
      {
        id: 'story-boarding',
        title: 'Story Boarding',
        // Streamed from Google Drive.
        type: 'embed',
        embedUrl: 'https://drive.google.com/file/d/1LxddAq3x_bmzNMC5LcApRX1xZcgjVBSm/preview',
        blurb:
          'This storyboard is the introduction to my own [[AAA game]] idea, created to establish ' +
          'the opening tone, the emotional setup, and the first glimpse of the world.\n\n' +
          'It is meant to function as the narrative entry point for the full experience, setting up ' +
          'the larger plot and giving the audience an early sense of the scale, conflict, and world-building behind the game.',
      },
    ],
  },
]
