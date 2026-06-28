export const links = {
  contactEmail: "kaveeshsuvan20@gmail.com",
  sourceCode: "https://github.com",
};

export const navLinks = [
  {
    id: 1,
    name: "Home",
    href: "#",
  },
  {
    id: 2,
    name: "About",
    href: "#about",
  },
  {
    id: 3,
    name: "Services",
    href: "#services",
  },
  {
    id: 4,
    name: "Work",
    href: "#work",
  },
  {
    id: 5,
    name: "Contact",
    href: "#contact",
  },
] as const;

export const clientReviews = [
  {
    id: 1,
    name: "Emily Johnson",
    position: "Creative Director at GreenLeaf Media",
    img: "/assets/review1.png",
    review:
      "Working with Kaveesh was a fantastic experience. He transformed our brand presence with high-quality video edits and poster designs. Creative work that helps brands stand out and make an impact.",
  },
  {
    id: 2,
    name: "Mark Rogers",
    position: "Founder of TechGear",
    img: "/assets/review2.png",
    review:
      "Kaveesh's social media content planning and graphic design work are outstanding. Our engagement rate doubled in just two months. He is professional, responsive, and delivers top-notch creative results.",
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    position: "Operations Manager at UrbanStyle",
    img: "/assets/review3.png",
    review:
      "I highly recommend Kaveesh. He took our complex branding ideas and created a beautiful, cohesive branding kit. His eye for detail in thumbnails and banners is exceptional.",
  },
  {
    id: 4,
    name: "David Smith",
    position: "CEO of StarLaunch",
    img: "/assets/review4.png",
    review:
      "Kaveesh's video editing and banner designs exceeded our expectations. He understands modern marketing trends and translates them perfectly into digital content. Incredible work!",
  },
] as const;

export const myProjects = [
  {
    title: "Cinematic Promotional Video Reel",
    desc: "A high-energy, cinematic promotional video edit designed to capture viewer attention and boost engagement on social channels.",
    subdesc:
      "Edited using professional color grading, sound design, and pacing matching modern cinematic trends, optimized for high social media performance.",
    href: "https://drive.google.com/drive/folders/1YXX8DmDBynogiReJdGxyK-xazkMZBCtl?usp=sharing",
    texture: "/textures/project/project1.mp4",
    category: "Video Editing",
    logo: "/assets/premiere.svg",
    logoStyle: {
      backgroundColor: "#1b002c",
      border: "0.2px solid #ea77ff",
      boxShadow: "0px 0px 60px 0px rgba(234, 119, 255, 0.3)",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      {
        id: 1,
        name: "Premiere Pro",
        path: "/assets/premiere.svg",
      },
      {
        id: 2,
        name: "After Effects",
        path: "/assets/aftereffects.svg",
      },
      {
        id: 3,
        name: "Photoshop",
        path: "/assets/photoshop.svg",
      },
    ],
  },
  {
    title: "Corporate Poster Design Campaign",
    desc: "A series of striking posters designed for corporate events and promotional social campaigns, focusing on corporate visual communication.",
    subdesc:
      "Built with high-contrast typography and dynamic layouts to deliver an impactful marketing message across print and digital media.",
    href: "https://drive.google.com/drive/folders/1PgrDB_Okzzbp_0dSKgUXbtWKB25Uy-mP?usp=sharing",
    texture: "/textures/project/project2.mp4",
    category: "Poster Designs",
    logo: "/assets/photoshop.svg",
    logoStyle: {
      backgroundColor: "#001d26",
      border: "0.2px solid #00c8ff",
      boxShadow: "0px 0px 60px 0px rgba(0, 200, 255, 0.3)",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      {
        id: 1,
        name: "Photoshop",
        path: "/assets/photoshop.svg",
      },
      {
        id: 2,
        name: "Illustrator",
        path: "/assets/illustrator.svg",
      },
    ],
  },
  {
    title: "High-Click-Through YouTube Thumbnails",
    desc: "Custom YouTube thumbnails designed with optimized composition, readable text hierarchies, and vibrant colors to maximize click-through rate.",
    subdesc:
      "Tailored for top creators to attract viewers instantly, using custom overlays, color correction, and expression enhancement.",
    href: "https://drive.google.com/drive/folders/1PgrDB_Okzzbp_0dSKgUXbtWKB25Uy-mP?usp=sharing",
    texture: "/textures/project/project3.mp4",
    category: "Thumbnail Designs",
    logo: "/assets/photoshop.svg",
    logoStyle: {
      backgroundColor: "#001d26",
      border: "0.2px solid #00c8ff",
      boxShadow: "0px 0px 60px 0px rgba(0, 200, 255, 0.3)",
    },
    spotlight: "/assets/spotlight3.png",
    tags: [
      {
        id: 1,
        name: "Photoshop",
        path: "/assets/photoshop.svg",
      },
      {
        id: 2,
        name: "Canva",
        path: "/assets/canva.svg",
      },
    ],
  },
  {
    title: "Modern Channel Banner Designs",
    desc: "Sleek social media banner designs for YouTube, LinkedIn, and Twitter channels, ensuring unified branding across profiles.",
    subdesc:
      "Designed with responsive layout boundaries in mind so the channel branding looks perfect on mobile, tablet, and desktop screens.",
    href: "https://drive.google.com/drive/folders/1PgrDB_Okzzbp_0dSKgUXbtWKB25Uy-mP?usp=sharing",
    texture: "/textures/project/project4.mp4",
    category: "Banner Designs",
    logo: "/assets/illustrator.svg",
    logoStyle: {
      backgroundColor: "#261300",
      border: "0.2px solid #ff9a00",
      boxShadow: "0px 0px 60px 0px rgba(255, 154, 0, 0.3)",
    },
    spotlight: "/assets/spotlight4.png",
    tags: [
      {
        id: 1,
        name: "Illustrator",
        path: "/assets/illustrator.svg",
      },
      {
        id: 2,
        name: "Figma",
        path: "/assets/figma.svg",
      },
    ],
  },
  {
    title: "Premium Corporate Certificates",
    desc: "Elegant and professional certificate templates designed for modern organizations, educational institutions, and digital training programs.",
    subdesc:
      "Features clean geometric borders, classic typography layouts, and a print-ready setup with custom vector elements.",
    href: "https://drive.google.com/drive/folders/1PgrDB_Okzzbp_0dSKgUXbtWKB25Uy-mP?usp=sharing",
    texture: "/textures/project/project5.mp4",
    category: "Certificate Designs",
    logo: "/assets/illustrator.svg",
    logoStyle: {
      backgroundColor: "#261300",
      border: "0.2px solid #ff9a00",
      boxShadow: "0px 0px 60px 0px rgba(255, 154, 0, 0.3)",
    },
    spotlight: "/assets/spotlight5.png",
    tags: [
      {
        id: 1,
        name: "Illustrator",
        path: "/assets/illustrator.svg",
      },
      {
        id: 2,
        name: "Canva",
        path: "/assets/canva.svg",
      },
    ],
  },
  {
    title: "Cohesive Visual Identity & Branding Kits",
    desc: "A complete visual identity package including logos, color palettes, typographies, and style guidelines for digital creators and brands.",
    subdesc:
      "Crafted to help businesses establish a memorable, premium market presence that communicates core values visually.",
    href: "https://drive.google.com/drive/folders/1PgrDB_Okzzbp_0dSKgUXbtWKB25Uy-mP?usp=sharing",
    texture: "/textures/project/project1.mp4",
    category: "Branding Kits",
    logo: "/assets/figma.svg",
    logoStyle: {
      backgroundColor: "#1b002c",
      border: "0.2px solid #ea77ff",
      boxShadow: "0px 0px 60px 0px rgba(234, 119, 255, 0.3)",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      {
        id: 1,
        name: "Figma",
        path: "/assets/figma.svg",
      },
      {
        id: 2,
        name: "Illustrator",
        path: "/assets/illustrator.svg",
      },
      {
        id: 3,
        name: "Photoshop",
        path: "/assets/photoshop.svg",
      },
    ],
  },
  {
    title: "Social Media Grid & Content Strategy",
    desc: "Complete planning, visual aesthetic templates, posting strategies, and copy curation for a major lifestyle brand profile.",
    subdesc:
      "Includes audience engagement strategies and interactive post designs that increased organic reach and follower growth.",
    href: "https://drive.google.com/drive/folders/1PgrDB_Okzzbp_0dSKgUXbtWKB25Uy-mP?usp=sharing",
    texture: "/textures/project/project2.mp4",
    category: "Social Media Management Projects",
    logo: "/assets/canva.svg",
    logoStyle: {
      backgroundColor: "#00b4d8",
      border: "0.2px solid #ffffff",
      boxShadow: "0px 0px 60px 0px rgba(0, 180, 216, 0.3)",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      {
        id: 1,
        name: "Canva",
        path: "/assets/canva.svg",
      },
      {
        id: 2,
        name: "Figma",
        path: "/assets/figma.svg",
      },
    ],
  },
] as const;

export const workExperiences = [
  {
    id: 1,
    name: "Creative Freelancer",
    pos: "Digital Media Specialist",
    duration: "2024 - Present",
    title:
      "Deliver end-to-end creative support including poster designs, custom channel branding, promotional campaigns, and social media layout planning for diverse creators and businesses.",
    icon: "/assets/figma.svg",
    animation: "victory",
  },
  {
    id: 2,
    name: "Video Editor",
    pos: "Freelance Content Creator",
    duration: "2024 - Present",
    title:
      "Edit high-quality reels, shorts, YouTube videos, and cinematic promos. Optimize color grading, audio effects, sound design, and motion graphics to maximize visual storytelling.",
    icon: "/assets/premiere.svg",
    animation: "clapping",
  },
  {
    id: 3,
    name: "Graphic Designer",
    pos: "Visual Designer",
    duration: "2023 - Present",
    title:
      "Designed hundreds of custom thumbnails, marketing flyers, branding kits, and certificate templates. Focused on typography hierarchy and striking visual composition.",
    icon: "/assets/photoshop.svg",
    animation: "salute",
  },
  {
    id: 4,
    name: "Social Media Manager",
    pos: "Digital Presence Planner",
    duration: "2024 - Present",
    title:
      "Manage social media schedules, design cohesive grid layouts, plan posts, and monitor audience engagement rates to build organic community growth.",
    icon: "/assets/canva.svg",
    animation: "idle",
  },
] as const;

export const socialLinks = [
  {
    name: "Instagram",
    icon: "/assets/instagram.svg",
    url: "https://instagram.com",
  },
  {
    name: "Twitter",
    icon: "/assets/twitter.svg",
    url: "https://twitter.com",
  },
  {
    name: "GitHub",
    icon: "/assets/github.svg",
    url: "https://github.com",
  },
] as const;
