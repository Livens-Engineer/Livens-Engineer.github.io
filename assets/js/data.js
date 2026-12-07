/* ==========================================================================
   LIVENS ENGINEER — PORTFOLIO DATA
   --------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT FOR MOST CONTENT UPDATES.

   It contains:
   - your personal details
   - navigation
   - projects (including tasks, progress, media and downloads)
   - academic courses
   - certifications
   - professional development timeline
   - skills
   - FAQs

   Read README.md for step-by-step instructions.
   Keep the commas and quotation marks exactly where they are.
   ========================================================================== */

const SITE = {
  name: "Livens Engineer",
  fullName: "Livens Byiringiro",
  shortName: "Livens",
  role: "Mechanical Engineering Student · Technical Designer",
  tagline: "Curiosity drives me. Engineering inspires me.",
  location: "Kigali, Rwanda",
  university: "University of Rwanda",
  degree: "BSc Mechanical Engineering",
  studyPeriod: "2025 — Present",
  email: "livensbyiringiro7@gmail.com",
  linkedin: "https://www.linkedin.com/in/byiringiro-livens-6a2934380",
  github: "https://github.com/Livens-Engineer",
  siteUrl: "https://livens-engineer.github.io/",
  profileImage: "assets/images/profile/livens-byiringiro.jpg",
  principle: "WE DESIGN. WE SIMULATE. WE INNOVATE THE FUTURE.",
  availability: "Open to internships, engineering collaborations and technical conversations.",
  lastUpdated: "December 2026"
};

const INTRO_PARAGRAPHS = [
  "I am a motivated Mechanical Engineering student with a deep curiosity about how almost everything around us works. From simple everyday mechanisms to complex machines, I have always been fascinated by understanding how things move, how they are designed, and how they can be improved.",
  "Guided by the engineering philosophy that if it moves, it is mechanical, I am passionate about exploring ideas, developing mechanical designs, simulating engineering systems and transforming concepts into practical solutions.",
  "I am a Certified SOLIDWORKS Professional (CSWP), with advanced certifications in Sheet Metal, Weldments and Drawing Tools. My journey continues through mechanical design, simulation, CNC manufacturing, product development and continuous learning.",
  "This portfolio is where I document that journey: the inspiration behind my ideas, the challenges I encounter, the designs I develop, the manufacturing processes I explore and the lessons I learn along the way. I believe engineering is not simply about knowing how things work; it is about discovering how to make them work better."
];

const NAV_ITEMS = [
  { label: "Home", href: "index.html", icon: "home" },
  { label: "Skills", href: "skills/index.html", icon: "tool" },
  { label: "Certifications", href: "certifications/index.html", icon: "badge" },
  {
    label: "Projects",
    href: "projects/index.html",
    icon: "cube",
    children: [
      { label: "All Projects", href: "projects/index.html" },
      { label: "Finished Projects", href: "projects/index.html?status=finished" },
      { label: "Ongoing Projects", href: "projects/index.html?status=ongoing" }
    ]
  },
  { label: "Academic Journey", href: "academic/index.html", icon: "book" },
  { label: "Professional Development", href: "development/index.html", icon: "growth" },
  { label: "FAQs", href: "faqs/index.html", icon: "question" },
  { label: "About", href: "about/index.html", icon: "person" },
  { label: "Contact", href: "contact/index.html", icon: "mail" }
];

const PROJECT_CATEGORIES = [
  "Mechanical Design",
  "Product Development",
  "CNC Manufacturing",
  "CAD Modelling",
  "Simulation and Analysis",
  "Fabrication and Assembly",
  "Robotics and Automation"
];

/* --------------------------------------------------------------------------
   PROJECTS
   --------------------------------------------------------------------------
   status: "finished" or "ongoing"
   progress is calculated automatically from the task list.
   Set sample: true for clearly-labelled example entries you will replace.

   Each project has these documentation sections:
   A. overview      B. inspiration    C. research
   D. design        E. manufacturing  F. tasks
   G. results       H. lessons        I. resources (downloads + videos)
   -------------------------------------------------------------------------- */

const PROJECTS = [
  {
    id: "aircraft-concept-design",
    title: "Aircraft Concept Design and Airflow Simulation",
    subtitle: "Turning an aircraft concept into a digital model and exploring how air moves around it.",
    status: "finished",
    category: "Simulation and Analysis",
    period: "2025",
    role: "Concept designer and simulation learner",
    tools: ["SOLIDWORKS", "SOLIDWORKS Flow Simulation", "Engineering drawings"],
    cover: "assets/images/projects/aircraft-placeholder.svg",
    coverAlt: "Placeholder technical drawing of an aircraft concept",
    featured: true,
    sample: false,
    keywords: "aircraft aerodynamics airflow simulation CAD wing fuselage lift drag",
    short: "An aircraft concept developed in CAD, followed by an introductory airflow simulation study of how geometry influences the flow field.",
    overview: {
      intro: "This project began with a simple question: how does the shape of an aircraft influence the way air moves around it? I developed an aircraft concept in CAD and used flow simulation to explore airflow behaviour, building a foundation in aerodynamics and simulation-driven design.",
      objectives: [
        "Translate an aircraft concept into a clean 3D CAD model.",
        "Learn how a CAD model is prepared for fluid-flow simulation.",
        "Visualise airflow behaviour around the concept geometry.",
        "Connect aerodynamic theory to practical design decisions."
      ],
      problem: "Aircraft geometry directly affects lift, drag and stability, but these relationships are difficult to see without visualising the flow field. The project created a controlled digital model for exploring that interaction.",
      outcome: "A digital aircraft concept and a first working understanding of flow-simulation setup, visualisation and interpretation. Simulation screenshots and the full report will be added as the documentation is prepared."
    },
    inspiration: {
      text: "Flight is one of the clearest examples of engineering solving a complex physical problem. My interest in aviation, atmospheric conditions and scientific observation led me to use an aircraft concept as a way to study how air and engineered systems interact.",
      points: [
        "Curiosity about aerodynamics and flight.",
        "Interest in simulation as an engineering design tool.",
        "A desire to connect CAD modelling with physical behaviour.",
        "An interest in atmospheric conditions and scientific observation."
      ]
    },
    research: {
      text: "I began by reviewing basic aerodynamic language and the relationship between geometry, airflow and performance. I then explored how a CAD model is prepared for simulation, including fluid domains, boundary conditions, meshing and result visualisation.",
      concepts: [
        "Lift, drag and basic aerodynamic forces.",
        "Airfoil and wing terminology.",
        "Fluid domains and boundary conditions.",
        "Mesh resolution and result interpretation.",
        "The difference between a concept model and a validated design."
      ],
      considerations: [
        "Keeping the geometry clean enough for a stable simulation.",
        "Choosing a domain size that captures the flow field.",
        "Balancing model detail with available computing power.",
        "Understanding that a simulation is an approximation, not proof."
      ],
      decisions: [
        "Start with a simplified concept before adding detail.",
        "Document assumptions alongside results.",
        "Treat the first simulation as a learning model, not a final performance prediction."
      ]
    },
    design: {
      text: "The concept was built as a digital model in SOLIDWORKS. The work focused on a clean, organised model structure and geometry that could be prepared for flow simulation. Detailed dimensions, drawings and screenshots will be added as they are organised.",
      materials: [
        "Concept stage: digital model only — no physical material selected.",
        "Future prototype: material choice to be based on mass, strength and manufacturing method."
      ],
      calculations: [
        { name: "Lift equation", formula: "L = ½ ρ V² S C_L", value: "Values to be documented", note: "A standard relationship used to frame the aerodynamic discussion." },
        { name: "Aspect ratio", formula: "AR = b² / S", value: "Geometry to be measured", note: "Useful for comparing wing planforms." }
      ],
      media: [
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for an aircraft CAD screenshot", caption: "CAD screenshots will be added here.", tag: "CAD" },
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for an airflow simulation result", caption: "Flow-simulation results will be added here.", tag: "Simulation" },
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for an engineering drawing", caption: "Concept drawings and dimensions will be added here.", tag: "Drawing" }
      ]
    },
    manufacturing: {
      intro: "This is a digital design and simulation project; no physical aircraft was manufactured. The stages below describe the digital workflow and will be updated with screenshots and simulation results.",
      stages: [
        { title: "Concept definition", date: "2025", description: "Defined the aircraft configuration and the questions the model needed to answer.", media: [] },
        { title: "CAD modelling", date: "2025", description: "Built the concept geometry in SOLIDWORKS, keeping the model organised for later simulation.", media: [] },
        { title: "Flow simulation", date: "2025", description: "Prepared the fluid domain and ran initial airflow studies to visualise behaviour around the concept.", media: [] },
        { title: "Review and reflection", date: "2025", description: "Reviewed the results, identified limitations and recorded what to improve in a future study.", media: [] }
      ]
    },
    tasks: [
      { stage: "Research", title: "Review basic aerodynamics", description: "Study lift, drag, airfoils and flow terminology.", status: "done" },
      { stage: "Concept", title: "Define the aircraft concept", description: "Choose a configuration and the questions the model should answer.", status: "done" },
      { stage: "CAD", title: "Build the CAD model", description: "Model the concept in SOLIDWORKS with a clean structure.", status: "done" },
      { stage: "Simulation", title: "Prepare the flow simulation", description: "Set up the fluid domain, boundary conditions and mesh.", status: "done" },
      { stage: "Simulation", title: "Run the airflow study", description: "Visualise the flow field around the concept.", status: "done" },
      { stage: "Review", title: "Review results and limitations", description: "Record what the study shows and what it cannot show.", status: "done" },
      { stage: "Documentation", title: "Publish report and screenshots", description: "Add the full documentation to this page.", status: "ongoing" }
    ],
    results: {
      text: "The project produced a concept model and an introductory flow-simulation study. The most valuable result was learning how design decisions show up in the flow field and how much care simulation setup requires.",
      achievements: [
        "Produced a complete aircraft concept in CAD.",
        "Completed an introductory airflow simulation workflow.",
        "Built a foundation for further aerodynamics study."
      ],
      limitations: [
        "Concept-level geometry, not a validated aircraft design.",
        "Simulation assumptions and mesh quality affect the results.",
        "No wind-tunnel or flight-test validation."
      ],
      improvements: [
        "Compare multiple configurations.",
        "Run a mesh-independence study.",
        "Document boundary conditions and assumptions more rigorously.",
        "Explore lift and drag estimates in more detail."
      ]
    },
    lessons: {
      text: "The project taught me that simulation is most useful when the question, assumptions and limitations are clear.",
      challenges: [
        "Preparing geometry that behaves well in a simulation.",
        "Understanding how mesh choices influence the result.",
        "Separating what the simulation shows from what I hoped it would show."
      ],
      skills: [
        "CAD modelling for analysis.",
        "Simulation setup and visualisation.",
        "Technical interpretation and reflection."
      ],
      lessons: [
        "Start with a clear engineering question.",
        "Document assumptions before running the study.",
        "Treat every result as something to question.",
        "A simple, well-understood model is more useful than a complicated one you cannot explain."
      ],
      differently: "Next time I would define the performance metrics and validation approach before starting the CAD model, so the simulation has a clear target."
    },
    downloads: [],
    videos: []
  },

  {
    id: "cnc-plasma-cutter",
    title: "CNC Plasma Cutter Design",
    subtitle: "Designing and planning a CNC plasma cutter around structural, motion and manufacturing requirements.",
    status: "ongoing",
    category: "CNC Manufacturing",
    period: "2025 — Present",
    role: "Design contributor",
    tools: ["SOLIDWORKS", "Engineering drawings", "Manufacturing planning"],
    cover: "assets/images/projects/cnc-placeholder.svg",
    coverAlt: "Placeholder technical drawing of a CNC plasma cutter gantry",
    featured: true,
    sample: false,
    keywords: "CNC plasma cutter gantry machine design manufacturing structural frame motion",
    short: "An ongoing design and planning project for a CNC plasma cutter, covering CAD models, structural concepts and manufacturing requirements.",
    overview: {
      intro: "This project is a collaborative design and planning exercise for a CNC plasma cutter. My contribution focuses on CAD models, structural concepts and the manufacturing requirements that connect the design to a buildable machine. The work is ongoing.",
      objectives: [
        "Develop a clear CAD concept for the machine structure.",
        "Consider stiffness, movement and manufacturing constraints together.",
        "Translate design intent into practical manufacturing requirements.",
        "Build experience in the design of a real fabrication tool."
      ],
      problem: "Access to accurate, affordable CNC cutting can be limited. A well-planned plasma cutter needs a stiff frame, controlled motion, safe operation and a design that can actually be manufactured and assembled.",
      outcome: "The project is still in development. The current outcome is a developing CAD concept and a manufacturing plan; fabrication, assembly and testing are future stages."
    },
    inspiration: {
      text: "CNC manufacturing turns a digital design into a physical part. I wanted to understand the machine behind that process — not only the cutting operation, but the structure, motion system and manufacturing decisions that make it repeatable.",
      points: [
        "Interest in CNC manufacturing and digital fabrication.",
        "Curiosity about how machine structure affects accuracy.",
        "A desire to connect CAD design with real manufacturing constraints.",
        "Experience working with a team on a practical engineering challenge."
      ]
    },
    research: {
      text: "The early work involved understanding plasma cutting, machine layout and the main design requirements. I looked at how the frame, gantry and cutting table work together, and how the design must support assembly, maintenance and safe operation.",
      concepts: [
        "Plasma cutting fundamentals and machine layout.",
        "Frame stiffness and structural load paths.",
        "Linear motion, gantry movement and cutting axes.",
        "Design for manufacturing, assembly and maintenance.",
        "Safety considerations around heat, sparks and moving parts."
      ],
      considerations: [
        "Structural stiffness versus weight and cost.",
        "Available manufacturing methods and tolerances.",
        "Access to components and standard materials.",
        "Assembly, adjustment and future maintenance.",
        "Safe operation and service access."
      ],
      decisions: [
        "Use a gantry layout that keeps the cutting area accessible.",
        "Keep the concept modular so parts can be manufactured and assembled in stages.",
        "Record assumptions that still need confirmation before fabrication."
      ]
    },
    design: {
      text: "The CAD concept models the frame, gantry and cutting table as a system. Structural concepts and manufacturing requirements are being reviewed together so that the design does not become a drawing that cannot be built. Dimensions and final material selections will be published when confirmed.",
      materials: [
        "Frame: structural steel is being considered — final section sizes to be confirmed.",
        "Cutting table: material and slat arrangement to be confirmed.",
        "Fasteners and motion components: selection pending design review."
      ],
      calculations: [
        { name: "Beam deflection check", formula: "δ = 5wL⁴ / (384EI)", value: "Inputs to be confirmed", note: "A stiffness check for the gantry beam concept." },
        { name: "Cutting travel", formula: "Travel = working length + clearance", value: "To be measured", note: "Defines the required machine envelope." }
      ],
      media: [
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for a CNC plasma cutter CAD model", caption: "The CAD assembly will be shown here.", tag: "CAD" },
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for a structural concept sketch", caption: "Structural concept sketches will be added here.", tag: "Concept" },
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for a manufacturing drawing", caption: "Manufacturing drawings will be added here.", tag: "Drawing" }
      ]
    },
    manufacturing: {
      intro: "The machine has not yet been fabricated. These stages record the design and planning work completed so far, and the manufacturing steps that remain.",
      stages: [
        { title: "Requirements and research", date: "2025", description: "Defined the purpose of the machine and the main functional requirements.", media: [] },
        { title: "Concept layout", date: "2025", description: "Explored frame and gantry layouts and selected a direction for the CAD model.", media: [] },
        { title: "CAD development", date: "2025 — Present", description: "Building the machine concept in SOLIDWORKS and checking how the parts fit together.", media: [] },
        { title: "Design review", date: "Ongoing", description: "Reviewing structure, motion, manufacturing and safety considerations before fabrication.", media: [] },
        { title: "Fabrication and assembly", date: "Planned", description: "Manufacture components, assemble the machine and prepare for testing.", media: [] }
      ]
    },
    tasks: [
      { stage: "Research", title: "Define requirements", description: "Clarify the cutting envelope, materials and operating needs.", status: "done" },
      { stage: "Concept", title: "Develop the frame concept", description: "Explore structural layouts for the machine.", status: "done" },
      { stage: "CAD", title: "Build the CAD concept", description: "Model the frame, gantry and table.", status: "done" },
      { stage: "Design review", title: "Review structural concept", description: "Check stiffness, load paths and support conditions.", status: "done" },
      { stage: "Design review", title: "Review motion and safety", description: "Confirm the movement concept and safe operation requirements.", status: "ongoing" },
      { stage: "Planning", title: "Complete the manufacturing plan", description: "Define processes, materials and assembly sequence.", status: "ongoing" },
      { stage: "Documentation", title: "Prepare the drawing package", description: "Produce dimensioned drawings for fabrication.", status: "pending" },
      { stage: "Fabrication", title: "Manufacture components", description: "Cut, machine and prepare the parts.", status: "pending" },
      { stage: "Testing", title: "Assemble and test", description: "Assemble the machine and evaluate its performance.", status: "pending" }
    ],
    results: {
      text: "The project is ongoing, so final results are not available yet. The current result is a developing machine concept and a clearer understanding of how structural, motion and manufacturing requirements interact.",
      achievements: [
        "Developed a CAD concept for the machine.",
        "Explored structural and manufacturing requirements as one design problem.",
        "Built practical experience in design planning."
      ],
      limitations: [
        "The machine has not yet been fabricated or tested.",
        "Final dimensions and material selections are still being reviewed.",
        "Performance data will only be published after testing."
      ],
      improvements: [
        "Complete a formal structural and motion review.",
        "Confirm component selection and manufacturing tolerances.",
        "Document the build process with photographs and video.",
        "Test the finished machine and record the results."
      ]
    },
    lessons: {
      text: "Designing a machine means designing the manufacturing process at the same time. A concept is only useful if it can be built, adjusted and maintained.",
      challenges: [
        "Balancing stiffness, weight, cost and manufacturability.",
        "Coordinating a design that depends on several connected systems.",
        "Keeping the concept honest about what has and has not been confirmed."
      ],
      skills: [
        "Machine concept design.",
        "CAD assembly planning.",
        "Design for manufacturing and assembly.",
        "Technical documentation."
      ],
      lessons: [
        "Check the manufacturing route early, not after the CAD is finished.",
        "Design for adjustment and maintenance.",
        "Document assumptions so the team can review them.",
        "Progress is easier to communicate when work is broken into clear stages."
      ],
      differently: "I would define the machine envelope and manufacturing constraints even earlier, before committing to the frame layout."
    },
    downloads: [],
    videos: []
  },

  {
    id: "mechanical-cad-sheet-metal",
    title: "Mechanical CAD and Sheet Metal Components",
    subtitle: "A growing collection of components, assemblies and manufacturable sheet-metal parts with engineering drawings.",
    status: "finished",
    category: "Mechanical Design",
    period: "2025",
    role: "CAD designer",
    tools: ["SOLIDWORKS", "Sheet Metal", "Drawing Tools", "Weldments"],
    cover: "assets/images/projects/sheetmetal-placeholder.svg",
    coverAlt: "Placeholder technical drawing of sheet-metal brackets",
    featured: true,
    sample: false,
    keywords: "SOLIDWORKS sheet metal weldments drawings CAD assembly mechanical components",
    short: "Mechanical components, assemblies and manufacturable sheet-metal models developed with a focus on dimensional accuracy and drawing quality.",
    overview: {
      intro: "This project collects mechanical CAD work covering components, assemblies, sheet-metal parts and detailed engineering drawings. The focus is on creating models that are accurate, well-organised and ready for manufacturing documentation.",
      objectives: [
        "Develop accurate part and assembly models in SOLIDWORKS.",
        "Apply sheet-metal features and bend considerations correctly.",
        "Produce clear, dimensioned engineering drawings.",
        "Build the habits required for professional CAD work."
      ],
      problem: "A 3D model is only useful when its dimensions, features and drawings communicate the design clearly enough to manufacture and inspect. The project develops that discipline through repeated practice.",
      outcome: "A growing portfolio of CAD models and drawing exercises. Selected models, renders and drawings will be published here as the portfolio is organised."
    },
    inspiration: {
      text: "The best way to understand mechanical design is to build things in CAD and then ask whether they could actually be made. Sheet metal is a good teacher because every bend, relief and tolerance has a manufacturing consequence.",
      points: [
        "Interest in precise mechanical design.",
        "Preparation for SOLIDWORKS professional certification.",
        "Curiosity about how sheet-metal parts move from flat pattern to finished form.",
        "A desire to build a strong CAD portfolio."
      ]
    },
    research: {
      text: "The work draws on engineering drawing standards, sheet-metal design principles and SOLIDWORKS feature workflows. Each exercise was reviewed for model stability, dimensional accuracy and drawing clarity.",
      concepts: [
        "Orthographic projection and drawing conventions.",
        "Sheet-metal bends, bend allowance and reliefs.",
        "Flat patterns and manufacturability.",
        "Assembly mates and component organisation.",
        "Weldment structure and drawing annotation."
      ],
      considerations: [
        "Model intent: features that update predictably.",
        "Material thickness and bend radius relationships.",
        "Drawing clarity: views, dimensions and tolerances.",
        "Naming, organisation and file structure."
      ],
      decisions: [
        "Build parts from a clear design intent rather than isolated features.",
        "Use drawing views that communicate the manufacturing information.",
        "Check the flat pattern before considering a sheet-metal part complete."
      ]
    },
    design: {
      text: "The portfolio includes parts and assemblies modelled with SOLIDWORKS, with an emphasis on sheet-metal features, weldments and detailed drawings. Specific dimensions and renders will be added as each piece of work is selected for publication.",
      materials: [
        "Sheet-metal exercises: material and thickness to be documented per part.",
        "Structural/weldment exercises: section sizes to be documented per model.",
        "Renders: material appearance is illustrative, not a final specification."
      ],
      calculations: [
        { name: "Bend allowance", formula: "BA = (π/180) × A × (R + K × T)", value: "Per-part values to be documented", note: "Used when preparing sheet-metal flat patterns." },
        { name: "Flat length", formula: "L = L1 + L2 + BA", value: "Per-part values to be documented", note: "A basic check for a simple bend." }
      ],
      media: [
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for a SOLIDWORKS part model", caption: "Selected SOLIDWORKS part models will be shown here.", tag: "CAD" },
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for a sheet-metal flat pattern", caption: "Sheet-metal flat patterns will be shown here.", tag: "Sheet Metal" },
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for an engineering drawing", caption: "Detailed engineering drawings will be shown here.", tag: "Drawing" }
      ]
    },
    manufacturing: {
      intro: "These are CAD and drawing exercises. Where a part is physically made, the manufacturing photographs and notes will be added to the relevant stage below.",
      stages: [
        { title: "Part modelling", date: "2025", description: "Created components from sketches and design intent, checking dimensions and feature order.", media: [] },
        { title: "Sheet-metal development", date: "2025", description: "Applied bends, reliefs and flat-pattern checks to manufacturable sheet-metal parts.", media: [] },
        { title: "Assembly and drawings", date: "2025", description: "Assembled components and prepared drawing views with dimensions and annotations.", media: [] },
        { title: "Review", date: "2025", description: "Checked model quality, drawing clarity and manufacturability assumptions.", media: [] }
      ]
    },
    tasks: [
      { stage: "Modelling", title: "Complete part modelling exercises", description: "Build accurate components with stable sketches and features.", status: "done" },
      { stage: "Sheet metal", title: "Complete sheet-metal exercises", description: "Apply bends, reliefs and flat-pattern checks.", status: "done" },
      { stage: "Assemblies", title: "Build assembly models", description: "Create assemblies and apply appropriate mates.", status: "done" },
      { stage: "Drawings", title: "Produce engineering drawings", description: "Create dimensioned views and annotations.", status: "done" },
      { stage: "Portfolio", title: "Select work for publication", description: "Choose the strongest models and renders for this page.", status: "done" }
    ],
    results: {
      text: "The project produced a collection of CAD exercises and drawing work that strengthened my modelling discipline and prepared me for professional certification. Selected work will be published as high-quality renders and drawing sheets.",
      achievements: [
        "Developed a broad set of SOLIDWORKS modelling skills.",
        "Practised sheet-metal design and flat-pattern checks.",
        "Produced engineering drawings intended for manufacture.",
        "Prepared for advanced SOLIDWORKS certifications."
      ],
      limitations: [
        "The work is exercise-based rather than a single commercial product.",
        "Only selected models will be published to keep the portfolio focused.",
        "Some models may be simplified for learning purposes."
      ],
      improvements: [
        "Publish a curated set of models with renders and drawings.",
        "Add a full design-for-manufacture review for one assembly.",
        "Include a physical fabricated part with workshop photographs."
      ]
    },
    lessons: {
      text: "Clean CAD is not about making a model look complicated. It is about making the design understandable, editable and manufacturable.",
      challenges: [
        "Building models that remain stable when dimensions change.",
        "Applying sheet-metal rules without compromising the design.",
        "Deciding how much detail belongs in a drawing."
      ],
      skills: [
        "SOLIDWORKS part and assembly modelling.",
        "Sheet-metal design.",
        "Weldments and drawing tools.",
        "Engineering drawing interpretation."
      ],
      lessons: [
        "Plan the feature tree before modelling.",
        "Name and organise everything.",
        "Check the flat pattern and drawing early.",
        "A good drawing is part of the design, not an afterthought."
      ],
      differently: "I would document design intent and manufacturing assumptions alongside each model from the beginning."
    },
    downloads: [],
    videos: []
  },

  {
    id: "sample-product-development",
    title: "[Sample] Product Development Project",
    subtitle: "An example project slot showing how an ongoing product development project is documented.",
    status: "ongoing",
    category: "Product Development",
    period: "Add period",
    role: "Add your role",
    tools: ["Add your tools"],
    cover: "assets/images/projects/sample-product-placeholder.svg",
    coverAlt: "Sample placeholder cover for a product development project",
    featured: false,
    sample: true,
    keywords: "sample placeholder product development",
    short: "EXAMPLE PLACEHOLDER — replace this entry with your next product development project. It demonstrates how an ongoing project, tasks and progress are structured.",
    overview: {
      intro: "This is a sample entry, not a real project. Replace the text in assets/js/data.js with your own product development work. It is here so you can see how an ongoing project is structured before you add real content.",
      objectives: ["Replace this objective with your own.", "Describe what the project is meant to achieve.", "Explain how you will measure success."],
      problem: "Describe the real problem or opportunity your project addresses.",
      outcome: "Describe the expected outcome. Do not claim results that have not happened yet."
    },
    inspiration: {
      text: "Explain what inspired this project and why you decided to develop it.",
      points: ["Add an inspiration point.", "Add a second point.", "Add a third point."]
    },
    research: {
      text: "Describe your initial research, sketches, alternative concepts and design decisions.",
      concepts: ["Add a concept or principle you researched.", "Add another concept.", "Add a third concept."],
      considerations: ["Add a design consideration.", "Add a constraint.", "Add a trade-off."],
      decisions: ["Explain a design decision.", "Explain another decision."]
    },
    design: {
      text: "Describe your CAD model, renders, drawings, material selection and calculations.",
      materials: ["Add your material choice and why.", "Add a second material."],
      calculations: [
        { name: "Add calculation name", formula: "Add formula", value: "Add value", note: "Explain what the calculation checks." }
      ],
      media: [
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for a product development CAD image", caption: "Add your own CAD image here.", tag: "CAD" }
      ]
    },
    manufacturing: {
      intro: "Describe the manufacturing process step by step. Add photographs or videos to each stage.",
      stages: [
        { title: "Add stage title", date: "Add date", description: "Describe what happened at this stage.", media: [] },
        { title: "Add next stage", date: "Add date", description: "Describe the next step in the build.", media: [] }
      ]
    },
    tasks: [
      { stage: "Research", title: "Complete initial research", description: "Replace this with a real task.", status: "done" },
      { stage: "Concept", title: "Develop the first concept", description: "Replace this with a real task.", status: "done" },
      { stage: "CAD", title: "Complete CAD modelling", description: "Replace this with a real task.", status: "ongoing" },
      { stage: "Documentation", title: "Prepare engineering drawings", description: "Replace this with a real task.", status: "pending" },
      { stage: "Fabrication", title: "Manufacture components", description: "Replace this with a real task.", status: "pending" },
      { stage: "Testing", title: "Test and evaluate", description: "Replace this with a real task.", status: "pending" }
    ],
    results: {
      text: "This project is ongoing. Replace this text with actual results when they are available.",
      achievements: ["Add a verified achievement."],
      limitations: ["Add a limitation."],
      improvements: ["Add a possible improvement."]
    },
    lessons: {
      text: "Replace this with the lessons you actually learned.",
      challenges: ["Add a challenge you encountered."],
      skills: ["Add a skill you developed."],
      lessons: ["Add a lesson learned."],
      differently: "Explain what you would do differently next time."
    },
    downloads: [],
    videos: []
  },

  {
    id: "sample-robotics-automation",
    title: "[Sample] Robotics and Automation Project",
    subtitle: "An example finished project slot you can replace with your own robotics or automation work.",
    status: "finished",
    category: "Robotics and Automation",
    period: "Add period",
    role: "Add your role",
    tools: ["Add your tools"],
    cover: "assets/images/projects/sample-robotics-placeholder.svg",
    coverAlt: "Sample placeholder cover for a robotics and automation project",
    featured: false,
    sample: true,
    keywords: "sample placeholder robotics automation",
    short: "EXAMPLE PLACEHOLDER — replace this entry with a completed robotics or automation project. Every section below is ready for your own content.",
    overview: {
      intro: "This is a sample entry, not a real project. Use it as a template for a finished robotics or automation project, then replace or delete it in assets/js/data.js.",
      objectives: ["Replace this objective.", "Describe the automation goal.", "Describe how the result was evaluated."],
      problem: "Describe the real problem the project addressed.",
      outcome: "Describe what was actually completed and tested."
    },
    inspiration: {
      text: "Explain what inspired this project.",
      points: ["Add an inspiration point.", "Add a second point."]
    },
    research: {
      text: "Describe the research and concept development behind the project.",
      concepts: ["Add a concept.", "Add another concept."],
      considerations: ["Add a design consideration."],
      decisions: ["Explain a design decision."]
    },
    design: {
      text: "Describe the mechanical design, CAD, components and calculations.",
      materials: ["Add material choice and reason."],
      calculations: [
        { name: "Add calculation name", formula: "Add formula", value: "Add value", note: "Explain the check." }
      ],
      media: [
        { src: "assets/images/placeholders/media.svg", alt: "Placeholder for a robotics CAD image", caption: "Add your own CAD image here.", tag: "CAD" }
      ]
    },
    manufacturing: {
      intro: "Describe the build, assembly and testing process.",
      stages: [
        { title: "Add stage title", date: "Add date", description: "Describe the build stage.", media: [] },
        { title: "Add testing stage", date: "Add date", description: "Describe the test and result.", media: [] }
      ]
    },
    tasks: [
      { stage: "Research", title: "Complete initial research", description: "Replace this with a real task.", status: "done" },
      { stage: "Design", title: "Complete mechanical design", description: "Replace this with a real task.", status: "done" },
      { stage: "Fabrication", title: "Fabricate and assemble", description: "Replace this with a real task.", status: "done" },
      { stage: "Testing", title: "Test and document", description: "Replace this with a real task.", status: "done" }
    ],
    results: {
      text: "Replace this text with the actual result of your project.",
      achievements: ["Add a verified achievement."],
      limitations: ["Add a limitation."],
      improvements: ["Add a possible improvement."]
    },
    lessons: {
      text: "Replace this with your actual reflection.",
      challenges: ["Add a challenge."],
      skills: ["Add a skill."],
      lessons: ["Add a lesson."],
      differently: "Explain what you would change."
    },
    downloads: [],
    videos: []
  }
];

/* --------------------------------------------------------------------------
   ACADEMIC JOURNEY
   --------------------------------------------------------------------------
   These entries are based on the study areas listed in your CV.
   They are deliberately honest starter entries: no grades and no
   achievements are claimed. Add your real notes, labs and reflections.
   -------------------------------------------------------------------------- */

const COURSES = [
  {
    id: "engineering-drawing",
    title: "Engineering Drawing",
    code: "ED",
    year: "Year 1",
    status: "Study area",
    intro: "Engineering drawing is the language of mechanical design. This course develops the ability to read and produce technical drawings that communicate a part or assembly clearly enough to be manufactured and inspected.",
    topics: ["Orthographic projection", "Section views", "Dimensioning and tolerancing", "Assembly drawings", "Drawing conventions and standards"],
    concepts: ["How 3D objects are represented in 2D views", "The importance of datum and reference choices", "How dimensions communicate manufacturing intent", "How drawings support inspection and assembly"],
    difficulties: ["Visualising a 3D part from a set of 2D views.", "Choosing dimensions that are useful rather than merely complete.", "Keeping drawings clean and consistent."],
    helped: ["Sketching by hand before drawing in CAD.", "Using SOLIDWORKS drawing tools to check views.", "Reviewing drawings against a clear checklist."],
    resources: [
      { title: "Engineering Drawing textbooks", note: "Standard projection and dimensioning references." },
      { title: "SOLIDWORKS Drawing Tools", note: "Practical drawing sheets and annotation practice." }
    ],
    applications: ["Producing manufacturing drawings for CAD projects.", "Communicating design intent to a workshop or team.", "Preparing documentation for sheet-metal and weldment work."],
    labs: ["Manual drawing exercises.", "SOLIDWORKS drawing sheets with dimensions and annotations."],
    reflection: "This course changed how I see a drawing: it is not decoration around a model, but the instruction set for making it. I am continuing to improve the clarity and completeness of my drawing sheets."
  },
  {
    id: "engineering-mechanics",
    title: "Engineering Mechanics",
    code: "EM",
    year: "Year 1",
    status: "Study area",
    intro: "Engineering mechanics introduces the principles used to analyse forces, equilibrium and motion. It provides the foundation for understanding how structures and machine parts carry loads.",
    topics: ["Statics and equilibrium", "Free-body diagrams", "Moments and couples", "Friction", "Basic dynamics"],
    concepts: ["Forces as vectors", "Equilibrium conditions", "Load paths through a structure", "The relationship between force, mass and acceleration"],
    difficulties: ["Resolving forces correctly in complex systems.", "Choosing the right system boundary for a free-body diagram.", "Connecting a calculation to a real machine."],
    helped: ["Drawing free-body diagrams before writing equations.", "Working through problems from first principles.", "Checking units and limiting cases."],
    resources: [
      { title: "Engineering Mechanics textbooks", note: "Statics and dynamics problem practice." },
      { title: "Lecture notes and worked examples", note: "Course material used for revision." }
    ],
    applications: ["Checking structural concepts in machine design.", "Understanding loads on brackets, frames and shafts.", "Building a foundation for strength of materials."],
    labs: ["Problem sets and mechanics exercises.", "Laboratory demonstrations where available."],
    reflection: "Mechanics rewards careful drawing. I have learned to slow down at the free-body diagram stage, because a correct diagram makes the rest of the problem much easier."
  },
  {
    id: "manufacturing-processes",
    title: "Manufacturing Processes",
    code: "MP",
    year: "Year 1",
    status: "Study area",
    intro: "Manufacturing processes connects a design to the methods that can produce it. The course covers the main families of processes and the way material, geometry and quantity influence manufacturing choices.",
    topics: ["Casting and forming", "Machining", "Welding and joining", "CNC manufacturing", "Process selection"],
    concepts: ["Design for manufacturing", "Process capabilities and tolerances", "Material behaviour during manufacturing", "The cost and quality implications of process choice"],
    difficulties: ["Remembering the capabilities and limits of each process.", "Connecting textbook processes to workshop practice.", "Designing for a process rather than designing first and choosing later."],
    helped: ["Workshop demonstrations and machine observations.", "Comparing processes for the same part.", "Applying process thinking to the CNC plasma cutter project."],
    resources: [
      { title: "Manufacturing processes textbooks", note: "Process fundamentals and comparisons." },
      { title: "Workshop and machine observations", note: "Practical notes from demonstrations." }
    ],
    applications: ["Planning the CNC plasma cutter build.", "Preparing sheet-metal parts for manufacture.", "Understanding how tolerances affect assembly."],
    labs: ["Process demonstrations and workshop exercises.", "Manufacturing planning exercises."],
    reflection: "The course made me ask a new question in CAD: not only whether a part works, but whether it can be made, inspected and assembled at a sensible cost."
  },
  {
    id: "cad-fundamentals",
    title: "CAD Fundamentals",
    code: "CAD",
    year: "Year 1",
    status: "Study area",
    intro: "CAD fundamentals develops the ability to build, organise and document mechanical models. It is the base for the more advanced SOLIDWORKS work I continue to practise.",
    topics: ["Sketching and constraints", "Part modelling features", "Assemblies and mates", "Drawing creation", "Model organisation"],
    concepts: ["Design intent in a feature tree", "Fully defined sketches", "Parametric relationships", "Assembly constraints and degrees of freedom"],
    difficulties: ["Building models that update predictably.", "Avoiding over-complicated feature trees.", "Balancing speed with model quality."],
    helped: ["Planning the model before opening the software.", "Using simple, robust sketches.", "Reviewing models and rebuilding them from scratch."],
    resources: [
      { title: "SOLIDWORKS tutorials and help files", note: "Feature-based practice and reference." },
      { title: "Certification preparation material", note: "Structured practice for CSWA and CSWPA." }
    ],
    applications: ["Aircraft concept modelling.", "Sheet-metal and weldment design.", "Engineering drawing production."],
    labs: ["Part modelling exercises.", "Assembly and drawing exercises.", "Practice certification tests."],
    reflection: "Good CAD is mostly thinking. The features are easy once the design intent and the manufacturing route are clear."
  },
  {
    id: "programming-fundamentals",
    title: "Programming Fundamentals",
    code: "PRG",
    year: "Year 1",
    status: "Study area",
    intro: "Programming fundamentals introduces computational thinking: breaking a problem into steps, representing information and testing a solution. It supports engineering analysis, automation and data handling.",
    topics: ["Variables and data types", "Control flow", "Functions", "Basic algorithms", "Problem decomposition"],
    concepts: ["Thinking in clear, testable steps", "The importance of input validation", "How automation supports engineering work", "How to debug systematically"],
    difficulties: ["Moving from an idea to a complete, working solution.", "Handling errors and unexpected inputs.", "Testing beyond the obvious case."],
    helped: ["Writing small programs and testing them frequently.", "Breaking the problem into functions.", "Reading error messages carefully."],
    resources: [
      { title: "Course notes and exercises", note: "Programming fundamentals material." },
      { title: "Online practice platforms", note: "Short exercises for problem-solving practice." }
    ],
    applications: ["Structuring project data on this website.", "Thinking about automation in CNC and engineering workflows.", "Handling and interpreting technical data."],
    labs: ["Programming exercises and small projects."],
    reflection: "Programming has made me more precise about instructions. A computer does exactly what you write, which is a useful mirror for engineering procedures."
  }
];

const PLANNED_COURSES = [
  { title: "Fluid Mechanics", note: "Planned study area — notes will be added after the course." },
  { title: "Strength of Materials", note: "Planned study area — notes will be added after the course." },
  { title: "Thermodynamics", note: "Planned study area — notes will be added after the course." },
  { title: "Machine Design", note: "Planned study area — notes will be added after the course." }
];

/* --------------------------------------------------------------------------
   CERTIFICATIONS
   --------------------------------------------------------------------------
   Your CV lists CSWP, CSWA (Mechanical, Electrical, Sustainable Design,
   Additive Manufacturing), CSWPA Sheet Metal and CSWPA Drawing Tools.
   CSWPA Weldments is included because your project brief asked for it;
   confirm it in README.md before publishing.
   No certificate numbers or verification links are invented.
   -------------------------------------------------------------------------- */

const CERTIFICATIONS = [
  {
    id: "cswp",
    name: "Certified SOLIDWORKS Professional",
    abbreviation: "CSWP",
    level: "Professional",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Professional-level certification covering advanced part modelling, configurations, assemblies and drawings.",
    focus: ["Advanced part modelling", "Configurations", "Assemblies", "Drawing documentation"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  },
  {
    id: "cswpa-sheet-metal",
    name: "Certified SOLIDWORKS Professional Advanced — Sheet Metal",
    abbreviation: "CSWPA-SM",
    level: "Advanced Professional",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Advanced certification focused on sheet-metal design, bend features, flat patterns and manufacturable sheet-metal documentation.",
    focus: ["Sheet-metal features", "Bend allowances", "Flat patterns", "Manufacturability"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  },
  {
    id: "cswpa-weldments",
    name: "Certified SOLIDWORKS Professional Advanced — Weldments",
    abbreviation: "CSWPA-WD",
    level: "Advanced Professional",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Advanced certification focused on structural weldments, profiles, cut lists and weldment drawings.",
    focus: ["Structural members", "Weldment profiles", "Cut lists", "Weldment drawings"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  },
  {
    id: "cswpa-drawing-tools",
    name: "Certified SOLIDWORKS Professional Advanced — Drawing Tools",
    abbreviation: "CSWPA-DT",
    level: "Advanced Professional",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Advanced certification focused on drawing views, dimensioning, annotations, sheet formats and drawing standards.",
    focus: ["Drawing views", "Dimensioning", "Annotations", "Sheet formats"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  },
  {
    id: "cswa-mechanical-design",
    name: "Certified SOLIDWORKS Associate — Mechanical Design",
    abbreviation: "CSWA",
    level: "Associate",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Associate-level certification covering fundamental part modelling, assemblies and drawing creation.",
    focus: ["Part modelling", "Assemblies", "Drawings", "Design fundamentals"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  },
  {
    id: "cswa-electrical",
    name: "Certified SOLIDWORKS Associate — Electrical",
    abbreviation: "CSWA-EL",
    level: "Associate",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Associate-level certification covering electrical schematic and harness documentation fundamentals.",
    focus: ["Electrical schematics", "Harness documentation", "System integration"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  },
  {
    id: "cswa-sustainable-design",
    name: "Certified SOLIDWORKS Associate — Sustainable Design",
    abbreviation: "CSWA-SD",
    level: "Associate",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Associate-level certification covering sustainable design principles and environmental impact considerations in product design.",
    focus: ["Sustainable design", "Material selection", "Environmental impact", "Design decisions"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  },
  {
    id: "cswa-additive-manufacturing",
    name: "Certified SOLIDWORKS Associate — Additive Manufacturing",
    abbreviation: "CSWA-AM",
    level: "Associate",
    issuer: "Dassault Systèmes / SOLIDWORKS",
    status: "Certified",
    description: "Associate-level certification covering additive manufacturing workflows, print preparation and design considerations.",
    focus: ["Additive manufacturing", "Print preparation", "Design for AM", "Part orientation"],
    image: "assets/images/certificates/certificate-placeholder.svg",
    issued: "",
    credentialId: "",
    verifyUrl: ""
  }
];

/* --------------------------------------------------------------------------
   PROFESSIONAL DEVELOPMENT TIMELINE
   -------------------------------------------------------------------------- */

const DEVELOPMENT = [
  {
    date: "2025 — Present",
    title: "Senior Designer",
    org: "University of Rwanda Mechanical Creative Club",
    type: "Leadership & technical practice",
    description: [
      "Participate in engineering design projects and apply scientific and engineering principles to practical technical challenges.",
      "Support technical measurements, engineering data recording, interpretation and project documentation.",
      "Use CAD and digital tools to develop design concepts and communicate technical information.",
      "Collaborate with club members and support practical learning and problem-solving."
    ],
    tags: ["Design projects", "CAD", "Technical documentation", "Teamwork"]
  },
  {
    date: "2025 — Present",
    title: "Class Representative",
    org: "University of Rwanda",
    type: "Representation & communication",
    description: [
      "Coordinate communication between students and lecturers.",
      "Organise academic activities and support the flow of information within the class.",
      "Represent student concerns and contribute to a constructive learning environment."
    ],
    tags: ["Communication", "Organisation", "Representation"]
  },
  {
    date: "Certification milestone",
    title: "Certified SOLIDWORKS Professional (CSWP)",
    org: "Dassault Systèmes / SOLIDWORKS",
    type: "Professional certification",
    description: [
      "Achieved the Certified SOLIDWORKS Professional credential.",
      "Continued through advanced certifications in Sheet Metal, Weldments and Drawing Tools.",
      "Applied certification skills to CAD, sheet-metal and drawing projects."
    ],
    tags: ["CSWP", "SOLIDWORKS", "Professional certification"]
  },
  {
    date: "Certification pathway",
    title: "SOLIDWORKS Associate and Advanced certifications",
    org: "Dassault Systèmes / SOLIDWORKS",
    type: "Continuous learning",
    description: [
      "Completed associate-level certifications in Mechanical Design, Electrical, Sustainable Design and Additive Manufacturing.",
      "Completed advanced professional certifications in Sheet Metal, Weldments and Drawing Tools.",
      "Continue to practise and document the skills behind each credential."
    ],
    tags: ["CSWA", "CSWPA", "Continuous learning"]
  },
  {
    date: "2021 — 2024",
    title: "Former President",
    org: "Red Cross Club, Petit Séminaire Saint Vincent Ndera",
    type: "Leadership & service",
    description: [
      "Led student activities and coordinated volunteer initiatives.",
      "Developed experience in organising teams, communicating with members and taking responsibility for outcomes."
    ],
    tags: ["Leadership", "Volunteering", "Team coordination"]
  }
];

/* --------------------------------------------------------------------------
   SKILLS
   --------------------------------------------------------------------------
   Levels use four steps: Advanced, Proficient, Working knowledge, Learning.
   No fake percentage scores are shown.
   -------------------------------------------------------------------------- */

const SKILLS = [
  {
    title: "Design & CAD",
    icon: "cube",
    description: "Turning an engineering idea into an accurate, organised and manufacturable model.",
    items: [
      { name: "SOLIDWORKS", level: "Advanced", note: "Parts, assemblies, configurations and drawings." },
      { name: "Mechanical CAD Design", level: "Advanced", note: "Design intent, feature planning and model organisation." },
      { name: "Sheet Metal Design", level: "Advanced", note: "Bends, reliefs, flat patterns and manufacturability." },
      { name: "Weldments", level: "Advanced", note: "Structural members, profiles and cut lists." },
      { name: "Engineering Drawing Tools", level: "Advanced", note: "Views, dimensions, annotations and standards." }
    ]
  },
  {
    title: "Simulation & Analysis",
    icon: "wave",
    description: "Using analysis to ask better engineering questions and understand physical behaviour.",
    items: [
      { name: "SOLIDWORKS Flow Simulation", level: "Working knowledge", note: "Airflow studies, domains, meshing and result review." },
      { name: "Engineering Calculations", level: "Proficient", note: "Force, geometry and basic design checks." },
      { name: "Design Validation", level: "Learning", note: "Connecting simulation results to design decisions." }
    ]
  },
  {
    title: "Manufacturing & Product",
    icon: "gear",
    description: "Connecting design decisions to real materials, processes and assemblies.",
    items: [
      { name: "CNC Manufacturing", level: "Working knowledge", note: "Machine concepts, cutting processes and manufacturing planning." },
      { name: "Product Development", level: "Working knowledge", note: "Concept development, CAD and design iteration." },
      { name: "Fabrication & Assembly", level: "Working knowledge", note: "Manufacturing requirements, assembly and testing." },
      { name: "Design for Manufacturing", level: "Working knowledge", note: "Process choice, tolerances and buildability." }
    ]
  },
  {
    title: "Professional Practice",
    icon: "doc",
    description: "Communicating engineering work clearly and working effectively with others.",
    items: [
      { name: "Technical Documentation", level: "Proficient", note: "Reports, project records and drawing packages." },
      { name: "Data Collection & Interpretation", level: "Proficient", note: "Measurements, records and technical analysis." },
      { name: "Microsoft Excel, Word & PowerPoint", level: "Proficient", note: "Analysis, reporting and presentations." },
      { name: "Technical Presentations", level: "Working knowledge", note: "Explaining design decisions and project progress." },
      { name: "Teamwork & Communication", level: "Proficient", note: "Club projects, class representation and collaboration." }
    ]
  }
];

const TOOLS = [
  { name: "SOLIDWORKS", note: "Mechanical CAD" },
  { name: "SOLIDWORKS Flow Simulation", note: "Airflow analysis" },
  { name: "Sheet Metal", note: "Manufacturable parts" },
  { name: "Weldments", note: "Structural design" },
  { name: "Drawing Tools", note: "Technical drawings" },
  { name: "Microsoft Excel", note: "Data & calculations" },
  { name: "Microsoft Word", note: "Documentation" },
  { name: "Microsoft PowerPoint", note: "Presentations" }
];

/* --------------------------------------------------------------------------
   FAQs
   -------------------------------------------------------------------------- */

const FAQS = [
  {
    q: "Who is Livens?",
    a: "I am Livens Byiringiro, a Mechanical Engineering student at the University of Rwanda and a technical designer. I am a Certified SOLIDWORKS Professional with advanced certifications in Sheet Metal, Weldments and Drawing Tools. My work focuses on mechanical design, simulation, CNC manufacturing and product development."
  },
  {
    q: "What is your engineering philosophy?",
    a: "If it moves, it is mechanical. I believe engineering starts with curiosity, develops through design and simulation, and becomes real through manufacturing and testing. My guiding principle is: WE DESIGN. WE SIMULATE. WE INNOVATE THE FUTURE."
  },
  {
    q: "What certifications do you hold?",
    a: "I hold the Certified SOLIDWORKS Professional (CSWP) credential, advanced professional certifications in Sheet Metal, Weldments and Drawing Tools, and associate-level certifications in Mechanical Design, Electrical, Sustainable Design and Additive Manufacturing. Certificate images and verification details will be added only when available."
  },
  {
    q: "What software and tools do you use?",
    a: "My main engineering tool is SOLIDWORKS, including Flow Simulation, Sheet Metal, Weldments and Drawing Tools. I also use Microsoft Excel, Word and PowerPoint for calculations, documentation and presentations."
  },
  {
    q: "Are the projects on this site real?",
    a: "The aircraft concept, CNC plasma cutter and mechanical CAD projects are based on my actual university and club work. Detailed media, results and downloads are still being documented. Entries marked SAMPLE are clearly labelled placeholders and are not real projects."
  },
  {
    q: "Can I download CAD files or reports?",
    a: "Download links only appear when a real file has been added to a project. I do not publish fake download links. If you need a specific file, contact me and I will tell you what is available."
  },
  {
    q: "Are you available for internships or collaboration?",
    a: "Yes. I am open to internships, engineering collaborations, design projects and technical conversations. The best way to reach me is by email or LinkedIn."
  },
  {
    q: "Why do some images say PLACEHOLDER?",
    a: "Because I would rather label an empty space honestly than present a stock image as my own engineering work. Placeholder graphics are replaced with real photographs, CAD renders and drawings as each project is documented."
  },
  {
    q: "Do you display grades or academic results?",
    a: "No. This site documents learning, projects and reflections. It does not automatically display grades or claim academic achievements that have not been entered."
  },
  {
    q: "How is this website built?",
    a: "It is a static website built with HTML5, CSS3 and vanilla JavaScript, designed to be hosted for free on GitHub Pages. Project, course and certification content is stored in one data file so it can be updated without redesigning the site."
  }
];

/* --------------------------------------------------------------------------
   END OF DATA FILE
   -------------------------------------------------------------------------- */
