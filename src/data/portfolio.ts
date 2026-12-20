export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  type: string;
  responsibilities: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
  level: 'core' | 'tools' | 'applied';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  methodology?: string[];
  featured?: boolean;
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
}

export interface AchievementItem {
  event: string;
  institution: string;
  date: string;
  description: string;
  award?: string;
}

export const PERSONAL_INFO = {
  name: "THANGAPANDI ADITYA",
  title: "Product Support Engineer | EV Diagnostics | Electric Vehicle Engineering",
  phone: "+91-9381448501",
  email: "thangapandiaditya@gmail.com",
  linkedin: "https://linkedin.com/in/thangapandi-aditya", // editable placeholder
  github: "https://github.com/thangapandi-aditya", // editable placeholder
  summary:
    "Product Support Engineer with hands-on experience supporting electric commercial vehicles at Euler Motors. Experienced in EV diagnostics and troubleshooting across Battery Management Systems (BMS), Vehicle Control Units (VCU), Motor Control Units (MCU), On-Board Chargers (OBC), and CAN communication. Skilled in using PCAN View for communication analysis, investigating battery and charging faults, preparing technical reports, and coordinating with service and engineering teams. Holds a B.Tech in Electronics and Communication Engineering, with academic exposure to embedded systems, IoT, image processing, and machine learning.",
  profileImage: `${import.meta.env.BASE_URL}images/profile.jpg`,
  resumePath: `${import.meta.env.BASE_URL}resume.pdf`
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Euler Motors",
    position: "Product Support Engineer",
    duration: "August 2026 – Present",
    type: "Full-Time",
    responsibilities: [
      "Diagnose and troubleshoot electrical, electronic, and system-related issues in electric commercial vehicles.",
      "Investigate BMS, VCU, MCU, OBC, and DC-DC converter-related concerns as part of vehicle diagnostics.",
      "Use PCAN View to monitor CAN communication and investigate missing messages and communication-related faults.",
      "Analyse battery-related concerns, including cell-voltage imbalance, state-of-charge (SOC) abnormalities, and BMS fault codes.",
      "Investigate vehicle breakdowns, charging failures, intermittent faults, and unexpected vehicle shutdowns.",
      "Carry out electrical inspections, connector checks, and voltage measurements to support fault isolation."
    ]
  },
  {
    company: "Euler Motors",
    position: "Product Support Engineer Intern",
    duration: "04 August 2025 – 25 August 2026",
    type: "Internship",
    responsibilities: [
      "Supported diagnostics and troubleshooting of electric commercial vehicles.",
      "Assisted in inspecting and investigating faults across BMS, VCU, MCU, OBC, and DC-DC converter systems.",
      "Gained hands-on experience in CAN communication monitoring, vehicle diagnostics, and service documentation.",
      "Collaborated with technicians and service teams to identify vehicle issues and support root cause analysis and resolution."
    ]
  }
];

export const SKILL_CATEGORIES = [
  {
    category: "EV Systems",
    priority: "high",
    skills: [
      "BMS",
      "VCU",
      "MCU",
      "OBC",
      "DC-DC Converter",
      "Auxiliary and Primary Battery Systems",
      "EV Architecture"
    ]
  },
  {
    category: "Diagnostics and Tools",
    priority: "high",
    skills: [
      "PCAN View",
      "Coulson",
      "BMS Creator",
      "HEPU",
      "Octopus",
      "Xavier"
    ]
  },
  {
    category: "Technical Capabilities",
    priority: "high",
    skills: [
      "EV Diagnostics",
      "CAN Communication Analysis",
      "Fault-Code Analysis",
      "Electrical Troubleshooting",
      "Root Cause Analysis",
      "Vehicle Inspection",
      "PDI",
      "Technical Reporting"
    ]
  },
  {
    category: "Embedded Systems",
    priority: "medium",
    skills: [
      "Arduino",
      "Raspberry Pi",
      "Sensors",
      "IoT",
      "Basic Embedded Systems"
    ]
  },
  {
    category: "Programming and Software",
    priority: "normal",
    skills: [
      "C",
      "Java",
      "Python",
      "JavaScript",
      "HTML",
      "CSS",
      "React",
      "Spring Boot",
      "MySQL",
      "Git",
      "GitHub",
      "Postman"
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "brain-tumor",
    title: "Brain Tumor Detection: MRI Image Enhancement and Tumor Classification",
    category: "Final-Year Project",
    featured: true,
    description:
      "Developed a dual-module system for MRI image enhancement and brain tumor classification.",
    methodology: [
      "Applied Adaptive Wiener Filtering and RBF neural networks for noise reduction and feature extraction.",
      "Used SVM for tumor classification.",
      "Used CNN and K-means clustering for tumor segmentation and stage analysis."
    ],
    tags: [
      "CNN",
      "SVM",
      "RBF Neural Networks",
      "Wiener Filtering",
      "K-Means Clustering",
      "Image Processing"
    ]
  },
  {
    id: "smart-vehicle",
    title: "Smart Vehicle Automation",
    category: "Embedded Systems, IoT",
    featured: false,
    description:
      "Developed a rule-based vehicle automation system to detect traffic signals, sensitive zones, and lighting conditions for safety assistance.",
    tags: ["Embedded Systems", "IoT", "Sensors", "Rule-Based Automation"]
  },
  {
    id: "assistive-comm",
    title: "Assistive Communication System",
    category: "Machine Learning",
    featured: false,
    description:
      "Built a bidirectional assistive communication system that converts sign-language gestures into speech and speech into sign-language GIFs.",
    tags: ["Machine Learning", "Gesture Recognition", "Speech Processing", "Python"]
  },
  {
    id: "safety-helmet",
    title: "IoT-Based Safety Helmet",
    category: "IoT, Sensors",
    featured: false,
    description:
      "Designed a smart helmet for coal mine workers to monitor gas levels, temperature, and motion and generate safety alerts.",
    tags: ["IoT", "Gas Sensors", "Temperature Sensors", "Worker Safety", "Microcontrollers"]
  },
  {
    id: "drug-inventory",
    title: "Drug Inventory and Supply Chain Tracking System",
    category: "Java, Spring Boot, MySQL",
    featured: false,
    description:
      "Developed a full-stack application for drug inventory management, vendor and product approval, and order tracking using REST APIs and role-based access control.",
    tags: ["Java", "Spring Boot", "MySQL", "REST APIs", "RBAC"]
  }
];

export const PUBLICATION = {
  title:
    "Real-Time Bidirectional Assistive Communication System for Speech and Hearing-Impaired Persons Using Deep Learning Models.",
  conference:
    "IEEE International Conference on Emerging Technologies and Applications in Engineering (ICETEA 2025)",
  status: "Accepted under the IEEE Madras Section."
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    event: "Sindhanai Hackathon",
    institution: "SRM TRP Engineering College",
    date: "May 2025",
    description:
      "Developed RoadGuard, an AI-based road safety system with real-time monitoring."
  },
  {
    event: "Empower Tech Hackathon",
    institution: "VIT Chennai",
    date: "February 2025",
    description:
      "Enhanced an existing assistive communication project with modifications to gesture recognition and speech processing."
  },
  {
    event: "National-Level AI Autonomous Hackathon",
    institution: "VR Siddhartha Engineering College (VRSEC)",
    date: "2025",
    award: "Second Prize",
    description:
      "Secured Second Prize for developing a bidirectional sign-language and speech communication system."
  },
  {
    event: "HACKADEMIA 2K24",
    institution: "Narayana Engineering College",
    date: "October 2024",
    award: "2nd Prize",
    description:
      "Secured 2nd Prize for a smart vehicle automation solution with real-time alerts."
  },
  {
    event: "TechnoPulse-2024",
    institution: "R.S.R Engineering College",
    date: "2024",
    award: "1st Prize",
    description:
      "Secured 1st Prize for an IoT-based safety helmet for coal mine workers."
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech, Electronics and Communication Engineering",
    institution: "PBR Visvodaya Institute of Technology and Science",
    location: "Kavali, Andhra Pradesh",
    duration: "2022–2026",
    grade: "CGPA: 9.23"
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sree Sai Junior College",
    location: "Kavali, Andhra Pradesh",
    duration: "2020–2022",
    grade: "Percentage: 91.6%"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "R.R.E.M High School",
    location: "Kavali, Andhra Pradesh",
    duration: "2019–2020",
    grade: "Percentage: 90%"
  }
];
