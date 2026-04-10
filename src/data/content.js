export const installations = [
  {
    id: "phantom-lines-work",
    title: "Phantom Lines",
    year: "2024",
    location: "Studio 12, Hackney Wick",
    duration: "3 weeks",
    status: "Exhibited",
    sensors: ["PIR motion", "Temperature / humidity"],
    output: "Generative audio",
    description:
      "Environmental sensors distributed across the room map occupant movement and temperature into an evolving sound composition. As visitors enter, pause, or leave, the space inhales and exhales — a score written by presence.",
    longDescription:
      "The work began with a simple question: what does a room remember? Over three weeks, PIR sensors and temperature arrays listened continuously. The resulting audio never repeated — each session was a unique composition drawn from that day's human activity. Visitors reported feeling watched, then slowly understood they were being heard.",
    tags: ["Sound", "Generative", "Sensors"],
    writingId: "phantom-lines-writing",
    hasPhotos: true,
    hasSketches: true,
    num: "001",
  },
  {
    id: "pyramid-of-elements-work",
    title: "Pyramid of Elements",
    year: "2024",
    location: "Tate Exchange, London",
    duration: "1 week",
    status: "Exhibited",
    sensors: ["Ultrasonic proximity", "Capacitive touch"],
    output: "Archival print (per session)",
    description:
      "A 6×4 grid of LED panels responds to proximity and touch. Shadows become brushstrokes. The final light-state of each 30-minute session is photographed and printed — one archival print, given to the last visitor in the room.",
    longDescription:
      "I was interested in the idea of a collaborative drawing made without intent. No visitor knew they were contributing to a composition — they were simply moving, reaching, casting shadows. The print that resulted was always a surprise to whoever received it.",
    tags: ["Light", "Touch", "Print"],
    writingId: "pyramid-of-elements-writing",
    hasPhotos: true,
    hasSketches: true,
    num: "002",
  },
  {
    id: "topographic-memory",
    title: "Topographic Memory",
    year: "2023",
    location: "Goldsmiths, London",
    duration: "2 days",
    status: "Exhibited",
    sensors: ["Pressure sensor array (8×8 grid)"],
    output: "Plotter print, daily edition",
    description:
      "An 8×8 pressure sensor array beneath a fabric surface records a full day of human contact. At closing, the accumulated data is plotted as a topographic map — a landscape of the day's presence.",
    longDescription:
      "Each print was unique to its day. Tuesday looked different from Saturday. A quiet Monday morning produced wide, sparse contours; a busy workshop afternoon created dense ridges. The work made time visible as geography.",
    tags: ["Pressure", "Print", "Archive"],
    writingId: "topographic-memory-essay",
    hasPhotos: false,
    hasSketches: true,
    num: "003",
  },
  {
    id: "ambient-pulse",
    title: "Ambient Pulse",
    year: "2023",
    location: "Self-initiated, online documentation",
    duration: "Ongoing",
    status: "In development",
    sensors: ["Microphone array (4-channel)"],
    output: "Generative drawings, print on demand",
    description:
      "Four-channel microphone arrays translate ambient sound into evolving generative drawings. Visitors request a print at any moment — a freeze-frame of the room's acoustic state at that second.",
    longDescription:
      "Sound is invisible. This work tries to make it holdable. The algorithm maps frequency, amplitude, and directionality to line weight, curvature, and density. Every print is different. Every print is a portrait of a moment of listening.",
    tags: ["Sound", "Generative", "Drawing"],
    writingId: "ambient-pulse-notes",
    hasPhotos: false,
    hasSketches: true,
    num: "004",
  },
];

export const writing = [
  {
    id: "pyramid-of-elements-writing",
    title: "What does a room remember?",
    subtitle: "On making Pyramid of Elements",
    date: "March 2024",
    readTime: "8 min",
    tags: ["Process", "Sound", "Installation"],
    installationId: "pyramid-of-elements-work",
    excerpt:
      "I spent two weeks wiring sensors into walls and asking a room to listen. What came back was stranger and quieter than I expected.",
    body: `I started with a question that felt almost too simple: what would it sound like if a room paid attention?

Not a microphone picking up sound — the opposite. A room that listens to the fact of your presence. The temperature your body raises. The infrared signature of your movement. The moment you stop moving.

The sensor array went in first. Eight PIR sensors at different heights, angled to create overlapping detection zones. Two temperature/humidity units, one near the entrance, one at the far wall. The signal processing happened on a Raspberry Pi tucked behind a panel — nothing visible, nothing theatrical.

The audio engine mapped sensor values to parameters in a generative synthesiser. Motion created sustained tones. Temperature differentials introduced gentle frequency modulation. Stillness let the sound decay slowly, like breath held and released.

What surprised me most was how the space changed over time. A morning session sounded different from an evening one — not because I'd changed anything, but because the room had accumulated the day's warmth, and the sensors were responding to a subtly different environment.

Visitors kept asking: is someone controlling this? I said no. Some of them didn't believe me.`,
  },
  {
    id: "light-grid-notes",
    title: "Drawing with shadows",
    subtitle: "Notes from Light Grid Resonance",
    date: "February 2024",
    readTime: "5 min",
    tags: ["Light", "Collaboration", "Process"],
    installationId: "light-grid-resonance",
    excerpt:
      "Nobody in the room knew they were making a drawing. That was the point. The print they received at the end was always a surprise.",
    body: `The brief I gave myself was: make a drawing that nobody intends to make.

The grid was the obvious starting point — a matrix of addressable LEDs, each panel responding to the ultrasonic sensor above it. As you moved closer, the panel brightened. As you touched the frame, it held its state.

What I didn't anticipate was how people would use it once they understood. Some visitors stood still, making the grid settle into a quiet, low-luminosity state. Others moved quickly, leaving bright trails. Children ran at it. One person stood at the edge for twenty minutes, barely moving, watching others.

The print happened automatically. At the end of each session, a script captured the current LED state as a high-resolution grid image and sent it to the printer. One print per session. The last person in the room when the timer ended received it.

Some people waited, deliberately, to be last.`,
  },
  {
    id: "topographic-memory-essay",
    title: "Time as geography",
    subtitle: "On Topographic Memory",
    date: "November 2023",
    readTime: "10 min",
    tags: ["Essay", "Print", "Time"],
    installationId: "topographic-memory",
    excerpt:
      "A pressure sensor array records a day of human use. At closing, the data becomes a landscape. Tuesday looks different from Saturday.",
    body: `Maps have always been records of presence. A road appears on a map because people walked it. A city exists in cartography because people built and lived in it.

I wanted to make a map of a single day.

The pressure array sat beneath a stretched canvas — invisible, a few millimetres of foam and sensor between the surface and the floor. The algorithm accumulated readings over the course of the day, building a three-dimensional dataset of contact: where, how much, for how long.

At closing time, I ran the plotter.

The results were topographic in the literal sense — contour lines at regular pressure intervals, the highest-contact areas becoming dense ridges of line, the untouched zones remaining open. You could read the map like a landscape, or like a record of human attention.

Tuesday's map had a strong ridge along the left side — the path people took from the door to the window. Saturday's was denser, more chaotic, a mountain range where the workshop tables had been.

Each print was an edition of one.`,
  },
  {
    id: "ambient-pulse-notes",
    title: "Making sound holdable",
    subtitle: "Early notes on Ambient Pulse",
    date: "September 2023",
    readTime: "4 min",
    tags: ["Sound", "Early work", "Notes"],
    installationId: "ambient-pulse",
    excerpt:
      "Sound disappears as it happens. I wanted to make a version of it you could fold up and take home.",
    body: `The problem with sound is that it doesn't persist. A painting stays. A sculpture stays. Sound only ever exists in the moment of its hearing.

I've been thinking about what it would mean to make sound holdable.

Not a recording — that already exists. Not a waveform display — that's just data. Something that captures the *shape* of a sonic moment in a way that has some visual life of its own.

The current prototype uses four microphones in a loose array. The algorithm maps frequency content (split into bands) to line curvature, amplitude to line weight, and the directional difference between microphones to the density of marks in different regions of the page.

The results so far are somewhere between an abstract drawing and a scientific diagram. I'm not sure yet which direction I want to push them. The interesting moments are when the visual output is legible — when you can see the spike of a door slam in the composition, or the steady hum of the ventilation system as a baseline of evenly-spaced parallel lines.

Still early. Still noisy. But something is there.`,
  },
];

export const processSketches = [
  {
    id: "sensor-mapping-sketch",
    title: "Sensor placement study",
    date: "January 2024",
    medium: "Pencil on graph paper",
    installationId: "breath-of-the-room",
    description: "Early diagrams for PIR sensor positioning — trying to find overlapping detection zones that would feel like a continuous field rather than discrete triggers.",
  },
  {
    id: "grid-logic-sketch",
    title: "Grid response logic",
    date: "December 2023",
    medium: "Pen on notebook paper",
    installationId: "light-grid-resonance",
    description: "Working out how proximity distance should map to brightness — linear felt too mechanical, so I moved to a curve.",
  },
  {
    id: "contour-algorithm",
    title: "Contour line algorithm notes",
    date: "October 2023",
    medium: "Pencil + printed code annotations",
    installationId: "topographic-memory",
    description: "Figuring out the marching squares implementation for the plotter output. The pressure data needed smoothing before contouring or it looked like static.",
  },
  {
    id: "audio-mapping-sketch",
    title: "Frequency-to-line mapping",
    date: "August 2023",
    medium: "Pencil on dot-grid paper",
    installationId: "ambient-pulse",
    description: "First attempt at mapping audio frequency bands to visual parameters. Bass → weight, mids → curvature, highs → density.",
  },
  {
    id: "material-experiments",
    title: "Surface material tests",
    date: "July 2023",
    medium: "Physical samples + notes",
    installationId: null,
    description: "Testing different fabric weights over pressure arrays — how much material before the sensor reading degrades? Cotton canvas: fine. Upholstery velvet: too thick.",
  },
  {
    id: "wiring-diagram",
    title: "Raspberry Pi wiring diagram",
    date: "June 2023",
    medium: "Technical drawing, pen on paper",
    installationId: null,
    description: "GPIO pinout diagram for a 16-channel sensor array. Drawn to hand off to an electrician who had no idea what a Raspberry Pi was.",
  },
];
