// Edit this file to update homepage content. The rendering logic lives in app.js.
window.SITE_DATA = {
  profile: {
    name: "Shurui Hu",
    kicker: "Computer Engineering · Columbia University",
    title: "M.S. student working across AI systems, multimodal sensing, and embedded intelligence.",
    bio: "I build practical intelligent systems that connect sensing, learning, and deployment, with a focus on multimodal perception, edge AI, computer vision, and efficient computing.",
    photo: "https://github.com/ShuruiHu.png?size=720",
    location: "New York, USA",
    status: "Expected M.S. · Dec 2027",
    email: "sh4908@columbia.edu",
    cv: null,
    socials: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=8LGTPpIAAAAJ&hl=en" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/shurui-hu-204709434/" },
      { label: "GitHub", url: "https://github.com/ShuruiHu" }
    ]
  },

  about: [
    "I am pursuing an M.S. in Computer Engineering at Columbia University. Before Columbia, I received a B.S. in Computer Science and Technology (Big Data) from China University of Geosciences in 2026.",
    "My recent work spans efficient deep-learning deployment, medical image segmentation, and remote-sensing super-resolution. I am particularly interested in sensor–algorithm–system co-design: building models that remain useful when they meet real sensors, real hardware, and real deployment constraints."
  ],

  research: [
    {
      meta: "Medical Vision",
      title: "PolyMamba",
      description: "Polyp segmentation with spatial-prior guidance and high-frequency enhancement to improve dynamic context modeling and preserve clinically useful detail.",
      tags: ["Mamba", "Segmentation", "Frequency Modeling"]
    },
    {
      meta: "Remote Sensing",
      title: "LandSR-Mamba",
      description: "Land-cover super-resolution for detailed hazard assessment, combining state-space modeling, frequency enhancement, and multimodal spectral fusion.",
      tags: ["Remote Sensing", "Super-Resolution", "Mamba"]
    }
  ],

  publications: [
    {
      year: "2025",
      title: "PolyMamba: Spatial-prior Guided Mamba for Polyp Segmentation with High-Frequency Enhancement",
      authors: "R. Fu, S. Hu, X. Zheng, C. Tang, X. Liu",
      venue: "MICCAI 2025",
      url: "https://scholar.google.com/citations?user=8LGTPpIAAAAJ&hl=en"
    },
    {
      year: "2025",
      title: "LandSR-Mamba: Land Cover Super-Resolution for Detailed Hazard Assessment",
      authors: "S. Hu",
      venue: "IEEE HPCC 2025",
      url: "https://scholar.google.com/citations?user=8LGTPpIAAAAJ&hl=en"
    }
  ],

  projects: [
    {
      visual: "Ostrich-Inspired Bipedal Robot",
      accent: "amber",
      featured: true,
      image: "assets/img/ostrich-robot.jpg",
      imageAlt: "Ostrich Robot standing with its chest lights on",
      title: "Ostrich Robot",
      description: "An ostrich-inspired bipedal robot with a 3D-printed structure and multiple actuated degrees of freedom per leg. An on-body screen is the control center of the whole system, two chest lights switch in sync with adjustable brightness, and a camera sits on top of the head. Walking is learned in simulation and brought back to the real robot, which can squat and stand, walk slowly, walk fast, and be directed by the Wandora wand.",
      status: "In progress",
      detail: "Legged Robotics · Sim-to-Real · 3D Printing",
      links: [
        { label: "Video", url: "" },
        { label: "GitHub", url: "" }
      ]
    },
    {
      visual: "Embedded Networking",
      accent: "teal",
      image: "assets/img/vlan-switch.jpg",
      imageAlt: "Micro VLAN-managed switch with its status screen and connected Ethernet ports",
      title: "Micro VLAN-Managed Network Switch",
      description: "A compact managed Ethernet switch with real-time port monitoring, VLAN configuration, traffic display, and a small color GUI.",
      status: "Project page placeholder",
      detail: "Embedded · Networking"
    },
    {
      visual: "Human–Computer Interaction",
      accent: "violet",
      image: "assets/img/wandora-interaction.gif",
      imageAlt: "Rendered Wandora interface animation on its 160×80 color screen",
      title: "Wandora",
      description: "A multifunctional magic wand built on the ESP32-C6, with a 160×80 color screen, rotary encoder, finger buttons, IMU, and haptic feedback. It runs its own interactive system with themes, a card-based home screen, Wi-Fi/Bluetooth, OTA updates, a BLE air mouse, games, and signed installable apps, plus a native Windows firmware simulator. It also serves as the wand that commands the Ostrich Robot.",
      detail: "ESP32-C6 · Embedded UI · PlatformIO",
      links: [
        { label: "Video", url: "https://youtu.be/V5AOy-oEViQ" },
        { label: "GitHub", url: "https://github.com/ShuruiHu/Wandora" }
      ]
    },
    {
      visual: "Mechatronics & Control",
      accent: "slate",
      image: "assets/img/voron-2.4.jpg",
      imageAlt: "Voron 2.4 3D printer on the workbench",
      title: "Voron 2.4 3D Printer",
      description: "Independent assembly, wiring, configuration, and debugging of a Voron 2.4 3D printer with integrated motion, sensing, thermal, and embedded control subsystems.",
      status: "Completed",
      detail: "Embedded · Motion Control"
    }
  ],

  experience: [
    {
      time: "2026 — 2027",
      title: "Columbia University",
      place: "M.S. in Computer Engineering · New York, USA",
      description: "Graduate study in computer engineering with interests in AI systems, embedded computing, multimodal sensing, and hardware–software co-design."
    },
    {
      time: "2025",
      title: "The University of Hong Kong",
      place: "Research Intern · Department of Data and Systems Engineering",
      description: "Worked on low-light enhancement for autonomous-driving scenarios, including color-space analysis, model development, and evaluation on GPU and embedded NPU environments."
    },
    {
      time: "2022 — 2026",
      title: "China University of Geosciences",
      place: "B.S. in Computer Science and Technology (Big Data) · Wuhan, China",
      description: "Completed undergraduate study with an average score of 90/100 and research spanning computer vision, multimodal learning, edge AI, and data systems."
    },
    {
      time: "2025",
      title: "China Construction Bank, Jiangxi Branch",
      place: "Data Analysis Intern · Financial Technology Department",
      description: "Applied large-scale data analysis and machine-learning methods to transaction monitoring, abnormal-pattern detection, and intelligent verification workflows."
    }
  ]
};
