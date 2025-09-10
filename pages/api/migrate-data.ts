import { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/models/database';
import { ProgrammingProject, DesignProject } from '@/models/Project';
import { Certificate } from '@/models/Certificate';

// Programming Projects
const programmingProjects = [
  {
    title: 'DiscordBot Community v2',
    desc: 'A modular Discord bot for community servers, featuring command handling, event management, and utility functions. Built for easy customization and extension.',
    img: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    tech: ['Node.js', 'discord.js'],
    link: 'https://github.com/Gioxaa/discordbot-community-v2'
  },
  {
    title: 'Discord SelfBot MessageScheduler',
    desc: 'A self-bot for Discord that automatically sends scheduled messages to specified channels with random delays. Supports multi-account management and webhook logging.',
    img: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
    tech: ['Node.js', 'discord.js-selfbot-v13', 'axios'],
    link: 'https://github.com/Gioxaa/Discord-SelfBot-MessageScheduler'
  },
  {
    title: 'Growtopia Online Checker Webhook',
    desc: 'A Python-based webhook tool to check the online player status of Growtopia servers and send notifications. Useful for monitoring server uptime and automating alerts.',
    img: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
    tech: ['Python', 'Webhooks'],
    link: 'https://github.com/Gioxaa/growtopia-online-checker-webhook'
  },
  {
    title: 'Portfolio Website',
    desc: 'A modern portfolio website built with Next.js and React Bootstrap, featuring a responsive design and smooth animations.',
    img: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
    tech: ['Next.js', 'React', 'Bootstrap'],
    link: 'https://github.com/yourusername/portfolio'
  },
  {
    title: 'Bug Bounty Tools',
    desc: 'A collection of custom tools for bug bounty hunting and security testing, including automated scanners and report generators.',
    img: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
    tech: ['Python', 'Security'],
    link: 'https://github.com/yourusername/bug-bounty-tools'
  }
];

// Design Projects
const designProjects = [
  {
    title: 'A-Bully Prevention Campaign',
    desc: 'Visual campaign design to combat bullying among students',
    category: 'Poster Design',
    tools: ['Adobe Photoshop', 'Illustrator'],
    color: '#3b82f6',
    image: '/images/poster/compressed/abully.png',
    date: 'January 2023',
    client: 'School Project',
    detailedDesc: 'This anti-bullying poster campaign was designed to create awareness about different forms of bullying in educational environments. The designs emphasize empathy and action, encouraging students to speak up and support victims of bullying.',
    features: ['Bold typography', 'Impactful messaging', 'Attention-grabbing visuals', 'Call-to-action elements']
  },
  {
    title: 'Blackboard Website Mockup',
    desc: 'Educational platform UI design with focus on user experience',
    category: 'UI/UX Design',
    tools: ['Figma', 'Adobe XD'],
    color: '#6366f1',
    image: '/images/poster/compressed/bbmockup.png',
    date: 'February 2023',
    client: 'Educational Tech Project',
    detailedDesc: 'A comprehensive UI/UX redesign for an educational platform that focuses on improving student engagement and teacher workflow. The interface was designed with accessibility in mind, ensuring that all users could easily navigate and interact with the platform regardless of device.',
    features: ['Responsive design', 'Intuitive navigation', 'Student dashboard', 'Teacher controls', 'Assignment tracking']
  },
  {
    title: 'School ID Card Design',
    desc: 'Modern student identification card with security features',
    category: 'ID Design',
    tools: ['Adobe Photoshop', 'Illustrator'],
    color: '#0ea5e9',
    image: '/images/poster/compressed/mocknametag.png',
    date: 'March 2023',
    client: 'Local High School',
    detailedDesc: 'A redesign of student identification cards incorporating modern security features while maintaining a clean, professional appearance. The design includes QR code integration for quick access to student profiles and emergency information.',
    features: ['QR code integration', 'Tamper-evident features', 'Clean layout', 'School branding elements', 'Durable material recommendations']
  },
  {
    title: 'OSIS Council Campaign',
    desc: 'Student council election materials with cohesive branding',
    category: 'Campaign Design',
    tools: ['Adobe Photoshop', 'Canva'],
    color: '#8b5cf6',
    image: '/images/poster/compressed/osis.png',
    date: 'April 2023',
    client: 'Student Council',
    detailedDesc: 'A comprehensive campaign design package for student council elections, including posters, social media graphics, and presentation templates. The design establishes a strong, cohesive identity for the candidate while clearly communicating their platform and values.',
    features: ['Consistent branding', 'Multiple format designs', 'Strategic messaging', 'Visual hierarchy', 'Memorable campaign slogan']
  },
  {
    title: 'Ramadhan Kareem Greeting',
    desc: 'Digital greeting card design for the holy month',
    category: 'Greeting Design',
    tools: ['Adobe Photoshop', 'Illustrator'],
    color: '#10b981',
    image: '/images/poster/compressed/ramadhankareemm.png',
    date: 'May 2023',
    client: 'Personal Project',
    detailedDesc: 'A series of digital greeting cards designed for Ramadhan, featuring traditional Islamic patterns and calligraphy. The designs incorporate modern elements while respecting cultural and religious traditions, suitable for both print and digital sharing.',
    features: ['Traditional patterns', 'Arabic calligraphy', 'Digital sharing optimization', 'Print-ready files', 'Customizable text areas']
  },
  {
    title: 'RI 79th Anniversary',
    desc: 'Commemorative design for Indonesia\'s independence day',
    category: 'Commemorative Design',
    tools: ['Adobe Photoshop', 'Illustrator'],
    color: '#ef4444',
    image: '/images/poster/compressed/ri79.png',
    date: 'August 2023',
    client: 'Community Project',
    detailedDesc: 'A commemorative design celebrating the 79th anniversary of Indonesia\'s independence. The design incorporates national symbols and colors while presenting a modern, festive look suitable for various applications including banners, social media posts, and community event materials.',
    features: ['National symbolism', 'Versatile formats', 'Festive elements', 'Cultural motifs', 'Scalable design']
  }
];

// Certificates
const certificates = [
  {
    title: '3rd Place in Journalism Competition',
    issuer: 'PUSPRESNAS',
    date: 'May 2023',
    desc: '3rd place in the Journalism Competition at Rokan Hulu Regency level.',
    bgColor: 'var(--accent)',
    badgeColor: 'var(--accent-hover)',
    icon: 'FaCode',
    skills: ['Journalism', 'Writing', 'Communication'],
    imageUrl: '/images/certificates/cert1.jpg',
    category: 'Competition'
  },
  {
    title: '3rd Place in Short Film Competition',
    issuer: 'PUSPRESNAS',
    date: 'May 2024',
    desc: '3rd place in the Short Film Competition at Rokan Hulu Regency level.',
    bgColor: 'var(--secondary-accent)',
    badgeColor: 'var(--secondary-accent)',
    icon: 'FaShieldAlt',
    skills: ['Film Making', 'Storytelling', 'Editing'],
    imageUrl: '/images/certificates/cert2.jpg',
    category: 'Competition'
  },
  {
    title: '3rd Place in OSN Informatics',
    issuer: 'PUSPRESNAS',
    date: 'May 2024',
    desc: '3rd place in the National Science Olympiad (Informatics) at Rokan Hulu Regency level.',
    bgColor: 'var(--accent)',
    badgeColor: 'var(--accent-hover)',
    icon: 'FaBrain',
    skills: ['Programming', 'Algorithms', 'Problem Solving'],
    imageUrl: '/images/certificates/cert3.jpg',
    category: 'Competition'
  },
  {
    title: 'Zero to Hero Security Engineer',
    issuer: 'Siber Corner',
    date: 'October 13, 2023',
    desc: 'Comprehensive training on the basics of cyber security and Security Engineering techniques.',
    bgColor: 'var(--accent)',
    badgeColor: 'var(--accent-hover)',
    icon: 'FaShieldAlt',
    skills: ['Network Security', 'Penetration Testing', 'Vulnerability Analysis'],
    imageUrl: '/images/certificates/cert5.jpg',
    category: 'Training'
  },
  {
    title: 'Geospatial Competition',
    issuer: 'Badan Informasi Geospasial (BIG)',
    date: 'October 19, 2023',
    desc: 'National Geospatial Competition for high school students. Participated in mapping exercises, geographic information systems (GIS), and spatial data analysis.',
    bgColor: 'var(--secondary-accent)',
    badgeColor: 'var(--secondary-accent)',
    icon: 'FaLaptopCode',
    skills: ['Mapping', 'GIS', 'Spatial Analysis'],
    imageUrl: '/images/certificates/cert6.jpg',
    category: 'Competition'
  }
];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await dbConnect();
    
    // Check if migration has been done before
    const programmingCount = await ProgrammingProject.countDocuments();
    const designCount = await DesignProject.countDocuments();
    const certificateCount = await Certificate.countDocuments();
    
    if (programmingCount > 0 || designCount > 0 || certificateCount > 0) {
      return res.status(400).json({ 
        message: 'Migration has already been done',
        counts: {
          programmingProjects: programmingCount,
          designProjects: designCount,
          certificates: certificateCount
        }
      });
    }
    
    // Migrate data
    const insertedProgrammingProjects = await ProgrammingProject.insertMany(programmingProjects);
    const insertedDesignProjects = await DesignProject.insertMany(designProjects);
    const insertedCertificates = await Certificate.insertMany(certificates);
    
    return res.status(200).json({
      message: 'Migration successful',
      counts: {
        programmingProjects: insertedProgrammingProjects.length,
        designProjects: insertedDesignProjects.length,
        certificates: insertedCertificates.length
      }
    });
  } catch (error) {
    console.error('Migration error:', error);
    return res.status(500).json({ message: 'Error during migration', error });
  }
}
