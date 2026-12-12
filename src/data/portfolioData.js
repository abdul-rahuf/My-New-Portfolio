import timeZoneImage from '../../images/TimeZone.png'
import personalPortfolioImage from '../../images/PersonalPortfolio.png'

export const portfolio = {
  name: 'Abdul Rahuf',
  initials: 'AR',
  title: 'Aspiring Python Full Stack Developer',
  introduction:
    'I am an aspiring developer passionate about building modern, responsive, and user-friendly web applications. I enjoy learning new technologies, solving problems, and developing practical projects.',
  heroDescription:
    'I build modern and responsive web applications with a passion for clean code and great user experiences.',
  degree: 'B.Com Computer Application',
  college: 'Al Shifa College of Arts & Science',
  internship: {
    role: 'Software Development Intern',
    company: 'Bridegon Solution',
    status: 'Ongoing',
  },
  location: 'Kerala, India',
  interests: ['Full stack development', 'Building practical products', 'Learning new technologies'],
  links: {
    email: 'rahufvk1@gmail.com',
    github: 'https://github.com/abdul-rahuf',
    linkedin: 'https://www.linkedin.com/in/abdulrahufvk/',
    cv: '/MY%20CV.pdf',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  skillGroups: [
    {
      title: 'Frontend',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    },
    {
      title: 'State management',
      skills: ['Redux Toolkit'],
    },
    {
      title: 'Data fetching',
      skills: ['TanStack Query', 'Axios'],
    },
    {
      title: 'Development tools',
      skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
    },
  ],
  projects: [
    {
      name: 'TimeZone',
      category: 'Watch e-commerce',
      description:
        'A premium watch e-commerce application featuring product browsing, authentication, shopping cart, wishlist, checkout, and order management.',
      technologies: ['React', 'Redux Toolkit', 'TanStack Query', 'Axios', 'JSON Server'],
      kind: 'watch',
      image: timeZoneImage,
      links: { demo: '', github: '' },
    },
    {
      name: 'Personal Portfolio',
      category: 'Personal website',
      description:
        'A responsive personal portfolio website showcasing my technical skills, projects, education, and professional profile.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      kind: 'portfolio',
      image: personalPortfolioImage,
      links: { demo: '', github: '' },
    },
  ],
}
