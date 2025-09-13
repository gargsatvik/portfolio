import { CVData } from '@/types/cv';

export const cvData: CVData = {
  "owner": {
    "name": "Satvik Garg",
    "email": "gargsatvik31@outlook.com",
    "phone": "+44 7503 436915",
    "linkedin": "https://linkedin.com/in/satvikgarg",
    "portfolio": "https://gargsatvikportfolio.com",
    "github": "https://github.com/gargsatvik"
  },
  "education": [
    {
      "id": "uom_cs",
      "title": "BSc (Hons) Computer Science",
      "institution": "University of Manchester",
      "dates": "Sep 2024 – Jun 2027 (Expected)",
      "location": "Manchester, UK",
      "notes": [
        "First-Class Average (75%)",
        "Ranked top 10% of 250-student cohort in Data Structures, Algorithms, and Machine Learning."
      ]
    },
    {
      "id": "millennium_school",
      "title": "CBSE Class 12",
      "institution": "The Millennium School",
      "dates": "2022 – 2024",
      "location": "Haryana, India",
      "notes": [
        "Eng (96%), Phy (95%), Chem (95%), Math (94%), CS (95%)",
        "Graduated top 5% of 200 students; awarded merit certificate for academic excellence."
      ]
    }
  ],
  "projects": [
    {
      "id": "aether",
      "title": "Aether — AI-Powered Healthcare Assistant",
      "dates": "Jul 2025 – Sep 2025",
      "description": "Built a healthcare assistant; onboarded 200+ users in 1 month handling 2,000+ queries. Trained NLP model on 2.5M medical records, achieving 90% classification accuracy. Designed backend with Python + Flask + Firebase; merged Hugging Face and Google GenAI APIs. Decreased onboarding time by 40% via responsive front-end on Vercel.",
      "tech": ["Python","Flask","Firebase","Hugging Face","Google GenAI","Vercel"],
      "live": "https://health-app-lilac.vercel.app/",
      "thumbnail": "/assets/projects/aether/poster.svg",
      "previewVideo": "/assets/projects/aether/preview.mp4"
    },
    {
      "id": "ai_gym_buddy",
      "title": "AI Gym Buddy",
      "dates": "Apr 2025",
      "description": "Real-time pose feedback tool; won 3rd place at StudentHack. Achieved 85% accuracy in pose evaluation, reduced system latency to 200ms for live feedback.",
      "tech": ["Python","MediaPipe","Gemini API","Node.js"],
      "thumbnail": "/assets/projects/ai_gym/poster.svg",
      "previewVideo": "/assets/projects/ai_gym/preview.mp4"
    },
    {
      "id": "sccp",
      "title": "SCCP — Smart Campus Connect Platform",
      "dates": "May 2025 – Jul 2025",
      "description": "Built a campus event platform with RSVP, role-based access, and event detail pages; used by 150+ users in the first month. Backend: Next.js + Prisma + Firebase; NextAuth.js for authentication; UI with Tailwind CSS.",
      "tech": ["Next.js","Prisma","Firebase","NextAuth.js","Tailwind CSS"],
      "thumbnail": "/assets/projects/sccp/poster.svg",
      "previewVideo": "/assets/projects/sccp/preview.mp4"
    }
  ],
  "experience": [
    {
      "id": "zentech",
      "title": "Web Developer Intern",
      "company": "Zentech Solutions",
      "dates": "Jun 2025 – Aug 2025",
      "location": "Delhi, India",
      "bullets": [
        "Delivered 3 full-stack websites for 8,000+ monthly users; drove 30% lead conversion increase.",
        "Optimized React + Next.js apps; lowered page load times from 3.2s→ 2.1s (35% faster).",
        "Integrated Stripe + PayPal; administered £4,000+ transactions across 120+ orders.",
        "Implemented recommendation system using Python + basic ML algorithms; increased engagement by 20%."
      ]
    },
    {
      "id": "web3task",
      "title": "Tech Intern",
      "company": "Web3Task",
      "dates": "Aug 2025 – Sep 2025",
      "location": "Gurgaon, India",
      "bullets": [
        "Developed AI-powered event portal for 180+ students; lowered queues by 55%.",
        "Automated booking with Python + lightweight ML predictions; saved 15 hrs/month, cut errors by 45%.",
        "Maintained CI/CD with GitHub Actions; uptime 99.5%."
      ]
    }
  ],
  "roles": [
    {
      "id": "great_uni_hack",
      "title": "Logistics Head, Great Uni Hack",
      "organization": "CS Society, University of Manchester",
      "dates": "Nov 2024 – Present",
      "notes": [
        "Managed logistics for 200+ attendees; handled £8,000 budget, negotiated 20 vendor contracts.",
        "Led 8 volunteers; lowered setup time 25%, increased satisfaction 15%."
      ]
    },
    {
      "id": "daytrip",
      "title": "Events Head, Daytrip Society",
      "organization": "University of Manchester",
      "dates": "Oct 2024 – Present",
      "notes": [
        "Organized 5 excursions (50–100 participants each); turnout +40% YoY.",
        "Automated 200+ bookings; reduced coordination workload by 50%."
      ]
    }
  ],
  "skills": {
    "languages": ["Python","JavaScript (ES6+)","SQL"],
    "frameworks": ["React","Next.js","Node.js","Flask","TensorFlow","MediaPipe"],
    "databases": ["Firebase","Prisma","MySQL"],
    "cloud_devops": ["AWS","Vercel","Git","GitHub Actions"]
  },
  "links": {
    "email": "mailto:gargsatvik31@outlook.com",
    "linkedin": "https://linkedin.com/in/satvikgarg",
    "portfolio": "https://me-dun-gamma.vercel.app/",
    "github": "https://github.com/gargsatvik",
    "live_aether": "https://health-app-lilac.vercel.app/"
  }
};