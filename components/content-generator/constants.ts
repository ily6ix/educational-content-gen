import { GraduationCap, CheckCircle, BookOpen, MessageSquare, FileText, Atom, Calculator, Dna } from 'lucide-react';
import { Template, Subject, StudyResource } from './types';

export const TEMPLATES: Record<string, Template> = {
  'lesson-plan': {
    name: 'Lesson Plan',
    description: 'CAPS-aligned lesson plan with objectives, activities, and assessments',
    icon: GraduationCap,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    parameters: ['subject', 'topic', 'grade', 'duration']
  },
  'quiz': {
    name: 'Multiple Choice Quiz',
    description: 'NSC-style quiz with detailed solutions and working',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    parameters: ['subject', 'topic', 'grade', 'questionCount']
  },
  'study-guide': {
    name: 'Study Guide',
    description: 'Comprehensive study guide with formulas and worked examples',
    icon: BookOpen,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    parameters: ['subject', 'topic', 'grade', 'examType']
  },
  'discussion-prompts': {
    name: 'Discussion Questions',
    description: 'Critical thinking questions with detailed notes',
    icon: MessageSquare,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    parameters: ['subject', 'topic', 'grade', 'questionType']
  },
  'concept-summary': {
    name: 'Concept Summary',
    description: 'Detailed explanation with equations and examples',
    icon: FileText,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    parameters: ['subject', 'topic', 'grade', 'complexity']
  }
};

export const SUBJECTS: Record<string, Subject> = {
  'physical-science': {
    name: 'Physical Science',
    icon: Atom,
    color: 'text-red-600',
    topics: {
      10: ['Matter and Materials', 'Chemical Systems', 'Mechanics', 'Waves, Sound and Light'],
      11: ['Chemical Change', 'Chemical Systems', 'Mechanics', 'Waves, Sound and Light', 'Electricity and Magnetism'],
      12: ['Chemical Change', 'Chemical Systems', 'Mechanics', 'Waves, Sound and Light', 'Electricity and Magnetism']
    }
  },
  'mathematics': {
    name: 'Mathematics',
    icon: Calculator,
    color: 'text-blue-600',
    topics: {
      10: ['Algebraic Expressions', 'Exponents and Surds', 'Number Patterns', 'Functions', 'Finance and Growth', 'Trigonometry', 'Analytical Geometry', 'Statistics'],
      11: ['Exponents and Surds', 'Quadratic Functions', 'Hyperbolic Functions', 'Trigonometry', 'Analytical Geometry', 'Statistics', 'Probability'],
      12: ['Quadratic Functions', 'Exponential and Logarithmic Functions', 'Trigonometry', 'Analytical Geometry', 'Calculus', 'Statistics', 'Probability']
    }
  },
  'life-science': {
    name: 'Life Science',
    icon: Dna,
    color: 'text-green-600',
    topics: {
      10: ['Cell Biology', 'Plant and Animal Tissues', 'Support and Transport Systems', 'Biosphere to Ecosystems'],
      11: ['Photosynthesis and Respiration', 'Gaseous Exchange', 'Excretion', 'Reproduction', 'Biodiversity and Classification'],
      12: ['DNA: Code of Life', 'Meiosis', 'Reproduction', 'Genetics and Inheritance', 'Human Evolution', 'Human Impact on Environment']
    }
  }
};

export const GRADE_LEVELS = ['10', '11', '12'];

export const STUDY_RESOURCES: StudyResource[] = [
  // Featured South African Free Resources
  {
    title: 'Siyavula CAPS Textbooks',
    url: 'https://www.siyavula.com/',
    type: 'textbook',
    subject: 'all',
    description: 'Free CAPS-aligned textbooks by SA organization. Interactive practice exercises.',
    featured: true,
    free: true,
    southAfrican: true
  },
  {
    title: "Kevin's Maths & Science",
    url: 'https://www.youtube.com/@kevinsmathscience',
    type: 'video',
    subject: 'all',
    description: 'Free SA YouTube channel. Highly praised by Matric learners for exam prep.',
    featured: true,
    free: true,
    southAfrican: true
  },
  {
    title: 'FHSST Free Textbooks',
    url: 'https://www.fhsst.org/',
    type: 'textbook',
    subject: 'all',
    description: 'Free High School Science Texts. Openly licensed, downloadable SA textbooks.',
    featured: true,
    free: true,
    southAfrican: true
  },
  // Physical Science Resources
  {
    title: 'Siyavula Physical Sciences',
    url: 'https://www.siyavula.com/read/science/',
    type: 'website',
    subject: 'physical-science',
    description: 'Free CAPS-aligned Physical Sciences textbooks with worked examples',
    free: true,
    southAfrican: true
  },
  {
    title: 'STEMulator Virtual Lab',
    url: 'https://www.stemulator.co.za/',
    type: 'interactive',
    subject: 'physical-science',
    description: 'Free SA virtual learning environment with animated physics simulations',
    free: true,
    southAfrican: true
  },
  {
    title: 'Mindset Learn Physical Science',
    url: 'https://www.mindsetlearn.co.za/grade-12/physical-sciences',
    type: 'video',
    subject: 'physical-science',
    description: 'Free SA educational video lessons for Physical Science',
    free: true,
    southAfrican: true
  },
  // Mathematics Resources
  {
    title: 'Siyavula Mathematics',
    url: 'https://www.siyavula.com/read/maths/',
    type: 'website',
    subject: 'mathematics',
    description: 'Free CAPS-aligned Mathematics textbooks with step-by-step solutions',
    free: true,
    southAfrican: true
  },
  {
    title: 'Mindset Learn Mathematics',
    url: 'https://www.mindsetlearn.co.za/grade-12/mathematics',
    type: 'video',
    subject: 'mathematics',
    description: 'Free SA educational video lessons for Mathematics',
    free: true,
    southAfrican: true
  },
  {
    title: 'STEMulator Maths',
    url: 'https://www.stemulator.co.za/',
    type: 'interactive',
    subject: 'mathematics',
    description: 'Free SA interactive mathematics modules and virtual environments',
    free: true,
    southAfrican: true
  },
  // Life Sciences Resources
  {
    title: 'Siyavula Life Sciences',
    url: 'https://www.siyavula.com/read/science/grade-10-life-sciences/',
    type: 'website',
    subject: 'life-science',
    description: 'Free CAPS-aligned Life Sciences textbooks (Grade 10-12)',
    free: true,
    southAfrican: true
  },
  {
    title: 'Life Sciences CAPS Portal',
    url: 'https://sites.google.com/view/lifesciencescaps',
    type: 'portal',
    subject: 'life-science',
    description: 'Free SA portal with videos, workbooks, and past papers by grade',
    free: true,
    southAfrican: true
  },
  {
    title: 'Mindset Learn Life Sciences',
    url: 'https://www.mindsetlearn.co.za/grade-12/life-sciences',
    type: 'video',
    subject: 'life-science',
    description: 'Free SA educational video lessons for Life Sciences',
    free: true,
    southAfrican: true
  },
  // Government & Education Portals
  {
    title: 'WCED ePortal',
    url: 'https://wcedeportal.co.za/',
    type: 'portal',
    subject: 'all',
    description: 'Free Western Cape Education Dept portal with worksheets and resources',
    free: true,
    southAfrican: true
  },
  {
    title: 'StudySphere SA',
    url: 'https://studysphere.co.za/',
    type: 'portal',
    subject: 'all',
    description: 'Free SA portal with curated CAPS resources and past papers',
    free: true,
    southAfrican: true
  },
  {
    title: 'UCT Online High School',
    url: 'https://www.youtube.com/@UCTOnlineHighSchool',
    type: 'video',
    subject: 'all',
    description: 'Free SA university content aligned to CAPS curriculum',
    free: true,
    southAfrican: true
  }
];