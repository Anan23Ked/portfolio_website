import {installation_descriptions} from './installations';


export const installations = [

    {
    id: "expressions-work",
    title: "Expressions",
    year: "2026",
    location: "UCL Bartlett, London",
    duration: "2 weeks",
    status: "Exhibited",
    sensors: ["Servo Motor, Camera, Raspberry Pi "],
    output: "A puppet head with moving features, real-time, mimicking the human facial expressions that it sees.",
    longDescription: installation_descriptions[0].longDescription,
    description: installation_descriptions[0].description,
    tags: ["Light", "Touch", "Print"],
    writingId: "expressions-blog",
    hasPhotos: true,
    hasSketches: true,
    num: "001",
  },
     {
    id: "expressions-work",
    title: "Expressions",
    year: "2026",
    location: "UCL Bartlett, London",
    duration: "2 weeks",
    status: "Exhibited",
    sensors: ["Servo Motor, Camera, Raspberry Pi "],
    output: "A puppet head with moving features, real-time, mimicking the human facial expressions that it sees.",
    longDescription:
"This project explores what it means to be human through the lens of artificial intelligence embodied in a physical form. By observing and interpreting human facial expressions in real time, the system learns to mimic and respond to the emotions it perceives, much like a child learning from its surroundings. It exists as an experiment in how AI can move beyond abstract computation into a tangible, interactive presence—reflecting human behavior, emotions, and social cues through both digital intelligence and physical response.",
description: "A social installation where people can engage with a familiar-looking face that mirrors their own emotions, creating an interactive and immersive experience for users. The work explores themes of identity, empathy, and the humanization of technology, inviting visitors to reflect on their own expressions and emotions as they interact with the installation.",
    tags: ["Light", "Touch", "Print"],
    writingId: "expressions-blog",
    hasPhotos: true,
    hasSketches: true,
    num: "001",
  },

    {
    id: "twin-piano-work",
    title: "Twin Piano",
    year: "2026",
    location: "UCL Bartlett, London",
    duration: "2 weeks",
    status: "Exhibited",
    sensors: ["solenoid plunger, Hall Effect Sensor"],
    output: "Synchronour paired pianos that mimic each other's movements, creating a duet of sound and motion.",
    longDescription:
      "A 6×12 grid of LED display set upon an installation called Vespera, developed from the Connected Environments Team from Center for Advanced Spatial Analysis (CASA) under The Bartlett School of Architecture. This responds to physical rotations done on a seperate device designed and developed. The final light-state of each LED is a Sine wave output that resprests the elements of life, Red, Green, Blue and a ambiant mix of colours wave simulation for Fire, Earth, Water and Air. The work explores the relationship between physical interaction and digital output, creating a dynamic and immersive experience for visitors.",
    description:
      "A grid of light responds to physical rotations on a separate device. Each LED's brightness is determined by a sine wave that simulates the elements of life — fire, earth, water, air — creating a dynamic interplay of color and movement.",
    tags: ["Piano", "Music", "Mechanism"],
    writingId: "twin-piano-blog",
    hasPhotos: true,
    hasSketches: true,
    num: "002",
  },

  {
    id: "phantom-lines-work",
    title: "Phantom Lines",
    year: "2025",
    location: "UCL Bartlett, London",
    duration: "3 weeks",
    status: "Exhibited",
    sensors: ["Phone", "Position / orientation tracking"],
    output: "LED strip, real-time",
    description:
      "Experiencing virtual boundaries in the real world. Identifying points of intersection of a physical “stick” against a virtual AR boundary.",
    longDescription:
      "The work began with a simple question: can we see the virtual boundries in real space? Have tangible and emodied experience with it to visualise and transform how we capture and view data. A phone itself was used as the sensor to captture position and oirentation of the movements against the virtual model. This movement was tracked on an LED strip that lit up based on the data. The result was an immersive experience where visitors could feel the invisible lines of the AR world intersecting with their physical movements.",
    tags: ["Light", "Movement", "Sensors"],
    writingId: "phantom-lines-blog",
    hasPhotos: true,
    hasSketches: true,
    num: "003",
  },
  {
    id: "pyramid-of-elements-work",
    title: "Pyramid of Elements",
    year: "2025",
    location: "UCL Bartlett, London",
    duration: "2 weeks",
    status: "Exhibited",
    sensors: ["Rotary encoder"],
    output: "Light installation controlled by rotary encoders",
    longDescription:
      "A 6×12 grid of LED display set upon an installation called Vespera, developed from the Connected Environments Team from Center for Advanced Spatial Analysis (CASA) under The Bartlett School of Architecture. This responds to physical rotations done on a seperate device designed and developed. The final light-state of each LED is a Sine wave output that resprests the elements of life, Red, Green, Blue and a ambiant mix of colours wave simulation for Fire, Earth, Water and Air. The work explores the relationship between physical interaction and digital output, creating a dynamic and immersive experience for visitors.",
    description:
      "A grid of light responds to physical rotations on a separate device. Each LED's brightness is determined by a sine wave that simulates the elements of life — fire, earth, water, air — creating a dynamic interplay of color and movement.",
    tags: ["Light", "Touch", "Print"],
    writingId: "pyramid-of-elements-blog",
    hasPhotos: true,
    hasSketches: true,
    num: "004",
  },

];

export const processSketches = [
    {
    id: "expressions-sketch",
    title: "Server motor response diagram",
    date: "April 2026",
    medium: "Pencil on graph paper",
    installationId: "expressions-work",
    description: "Early diagrams for Phone attatched to the stick to move around should move. An extentios of the hand- peircing into the virtual world, to maximise the sense of reach and immersion.",
  },
  {
    id: "twin-piano-sketch",
    title: "Piano mechanism study",
    date: "January 2026",
    medium: "Pen on notebook paper",
    installationId: "twin-piano-work",
    description: "Exploring the mechanics of how the pianos would respond to each other's movements, creating a synchronized duet of sound and motion.",
  },
  {
    id: "phantom-lines-sketch",
    title: "Sensor placement study",
    date: "December 2025",
    medium: "Pencil on graph paper",
    installationId: "phantom-lines-work",
    description: "Early diagrams for Phone attatched to the stick to move around should move. An extentios of the hand- peircing into the virtual world, to maximise the sense of reach and immersion.",
  },
  {
    id: "pyramid-of-elements-sketch",
    title: "Grid response logic",
    date: "October 2025",
    medium: "Pen on notebook paper",
    installationId: "pyramid-of-elements-work",
    description: "Working out how rotation movements would intenify the light output, and how the sine wave output would create a dynamic interplay of colors. The sketch shows a grid with different levels of brightness corresponding to the intensity of the elements.",
  },
];

export const writings = [
  {
    id: "the-self-portrait-of-an-AI-blog ",
    title: "The Self-Portrait of an AI ",
    subtitle: "On the meaning of self, creativity and what defines these for AI system?",
    date: "2026-06-08",
    readTime: "8 min",
    tags: ["Rotary Encoder", "Lights", "Device"],
    installationId: "pyramid-of-elements-work",
    excerpt: "When artists make self-portraits, it is a reproduction of lived experiences, shared knowledge, observations of the world, self-identity and intuition- an element generated through time.",
  },

  {
    id: "expressions-blog",
    title: "Expressions",
    subtitle: "On reflecting one's facial expressions.",
    date: "2026-04-27",
    readTime: "8 min",
    tags: ["Servos","Movement","Camera"],
    installationId: "Expressions-work",
    excerpt: "Mimicking the way people show expresions on their fce. A puppet that moves its facial features to reflect what it sees.",
  },

  {
    id: "phantom-lines-blog",
    title: "Phantom Lines",
    subtitle: "On making the invisible, visible.",
    date: "2025-12-01",
    readTime: "8 min",
    tags: ["Light","Movement","Sensors"],
    installationId: "phantom-lines-work",
    excerpt: "Sensing the unseen. The idea for this  physical-analogue data device prototype was creating a hand that can detect the virtual world",
  },

  {
    id: "pyramid-of-elements-blog",
    title: "Pyramid of Elements",
    subtitle: "On controlling lights display through constant change.",
    date: "2025-10-15",
    readTime: "8 min",
    tags: ["Rotary Encoder","Lights","Device"],
    installationId: "pyramid-of-elements-work",
    excerpt: "Is it possible to capture the constant physical changes in our environment that’s backed by metrics and visually appealing enough whilst blurring the lines between technical and creative progress?",
  },

  {
    id: "twin-piano-blog",
    title: "Twin Piano",
    subtitle: "On synchrononous automatic playing piano",
    date: "2026-03-24",
    readTime: "8 min",
    tags: ["Sound","Movement","Mechanical"],
    installationId: "twin-piano-work",
    excerpt: "Imagine a piano being played by itself, the experience pof eatching the key move and play music notes on its own!",
  },
];
