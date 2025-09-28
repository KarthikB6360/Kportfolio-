import { ExternalLink, Github, ArrowRight, Filter, Grid, List } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with HTML, CSS,JS,Python and Django integration. Features include real-time inventory management, secure payments, and responsive design.',
      longDescription: 'Built a comprehensive e-commerce platform from scratch with advanced features including real-time inventory tracking, secure payment processing, user authentication, and administrative dashboard. The platform handles thousands of transactions daily and provides a seamless shopping experience across all devices.',
      image: 'https://s3-alpha.figma.com/hub/file/3680221974/75eb9966-3b00-4202-ab1d-6efd62972ffb-cover.png',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Python',  'Django'],
      featured: true,
      category: 'Full Stack',
      duration: '5 months',
      team: '1 developers',
      role: 'Lead Developer',
      challenges: [
        'Implementing real-time inventory synchronization across multiple warehouses',
        'Optimizing database queries for high-traffic periods like Black Friday',
        'Building a scalable microservices architecture'
      ],
      outcomes: [
        'Achieved 99.9% uptime during peak traffic',
        'Reduced page load times by 60%',
      ],
      gallery: [
        'https://th.bing.com/th/id/R.e610736880e6ef4f91b78d91c65c9357?rik=ggBY5gYmIrxvSg&riu=http%3a%2f%2femmamcintyrephotography.com%2fwp-content%2fuploads%2f2018%2f07%2fecommerce-website-template-homepage.jpg&ehk=6JuIXjRppQSfkrb3wSCiz9IwGaAC5AmxDYWT7XWUH3w%3d&risl=&pid=ImgRaw&r=0',
        'https://tse2.mm.bing.net/th/id/OIP.Rm69_GjCcBRjbDs6_bM2_wHaF1?pid=ImgDet&w=474&h=373&rs=1&o=7&rm=3',
        'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=400&h=300&fit=crop'
      ]
    },
    {
      title: 'Multimodel AI ChatBot',
      description: 'A real-time chat application powered by AI, featuring natural language understanding, multimodal input/output, and secure message encryption. The system supports multiple platforms, enabling seamless interaction across devices, and leverages advanced AI algorithms to provide intelligent, context-aware responses.',
      longDescription: 'Developed a cutting-edge AI-powered chat application that integrates natural language processing and multimodal capabilities, allowing users to interact through text, voice, and images. The chatbot utilizes advanced machine learning models to understand context and provide accurate, relevant responses. The application is built with a focus on security, implementing end-to-end encryption for all messages. It supports cross-platform functionality, ensuring a consistent user experience on web and mobile devices.',
      image: 'https://img.freepik.com/premium-photo/chatbot-robot-communicate-technology-intelligent-digital-help-assistance-online-concept_761841-663.jpg',
      technologies: ['Python','Gemini API','LLMs','VectorDB',],
      featured: true,
      category: 'AI/ML',
      duration: '4 months',
      team: '2 developers',
      role: 'AI Integration Lead',
      challenges: [
        'Implementing real-time AI response generation with low latency',
        'Ensuring message encryption without compromising performance',
        'Scaling WebSocket connections for thousands of concurrent users'
      ],
      outcomes: [
        'Achieved <500ms average AI response time',
        'Supported 10,000+ concurrent users',
        '95% user satisfaction rating'
      ]
    },
    {
      title: 'AI-Stock Predictor',
      description: 'An AI-driven stock market prediction tool that analyzes historical data and market trends to provide investment insights. Built with Python, TensorFlow, and Flask, the application features a user-friendly interface and real-time data visualization.',
      longDescription: 'An AI-driven stock market prediction tool that leverages machine learning algorithms to analyze historical stock data and market trends. The application provides users with actionable investment insights through a user-friendly interface built with Flask. Real-time data visualization is implemented using D3.js, allowing users to easily interpret complex data patterns. The backend is powered by TensorFlow, enabling advanced predictive analytics and model training.',
      image: 'https://www.damcogroup.com/wp-content/uploads/2023/10/stock-market-prediction-using-ai.jpg',
      technologies: ['HTML','CSS','JS','Python', 'Django'],
      featured: true,
      category: 'AI/ML',
      duration: '6 months',
      team: '1 developers',
      role: 'AI Integration Lead',
      challenges: [
        'Tuning machine learning models for accurate stock predictions',
        'An alyzing large datasets efficiently',
        'Tegrating real-time data feeds'
      ],
      outcomes: [
        'Achieved 85% prediction accuracy',
        'Trained models on 500+ data points',
        'Supported real-time data updates'
      ]
    },
    {
      title: 'NPTEL Verifier',
      description: 'An NPTEL certificate verification tool that uses OCR and AI to extract and validate certificate details. Built with Python, Flask, and Tesseract OCR, the application provides a simple interface for users to upload and verify their certificates.',
      longDescription: 'The NPTEL Verifier is an innovative tool designed to streamline the verification of NPTEL certificates using Optical Character Recognition (OCR) and Artificial Intelligence (AI). The application allows users to upload images of their NPTEL certificates, which are then processed using Tesseract OCR to extract relevant details such as name, course, and completion date. The extracted data is validated against a database of issued certificates to ensure authenticity. Built with Python and Flask, the application features a user-friendly interface that simplifies the verification process for both individuals and organizations.',
      image: 'https://nanonets.com/blog/content/images/2022/06/shutterstock_1785042593.jpg',
      technologies: ['Python','Gemini API','OCR','LLMs'],
      featured: true,
      category: 'AI/ML',
      duration: '2 months',
      team: '1 developers',
      role: 'AI Integration Lead',
      challenges: [
        'The verification accuracy of OCR on diverse certificate formats',
        'The integration of AI for enhanced data extraction',
        'Api rate limits and response times'
      ],
      outcomes: [
        'Over 90% verification accuracy',
        'Processed 100+ certificates',
        'OCR accuracy improved by 78%'
      ]
    },
    {
      title: 'Magazine Website',
      livedemo: 'https://karthikb6360.github.io/Mymagazine/',
      description: 'A magazine website built with React and Tailwind CSS, featuring a modern design, responsive layout, and interactive elements. The site includes sections for articles, interviews, and multimedia content.',
      image: 'https://d3vpszern3jgjo.cloudfront.net/wp-content/uploads/2021/11/Your-magazine-website.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      featured: false,
      category: 'Frontend',
      duration: '1 months',
      team: 'Solo project',
      role: 'Frontend Developer'
      
      
    },
    {
      title: 'Pizza Pie',
      livedemo: '',
      description: 'A Pizza ordering web application developed using HTML,CSS.., The app features a user-friendly interface, real-time order tracking, and secure payment integration.',
      image: 'https://cdn.dribbble.com/users/10559796/screenshots/20420646/media/446d0ff6c36838bde7be7f3a189615ed.png?resize=400x0',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
      featured: false,
      category: 'Frontend',
      duration: '5 days',
      team: '1 developers',
      role: 'Frontend Lead'
    },
    {
      title: 'Food Network',
      livedemo: '',
      description: 'A food order website built with HTML,CSS and JavaScript. The site features a modern design, responsive layout, and interactive elements. The site includes sections for recipes, reviews, and multimedia content.',
      image: 'https://user-images.githubusercontent.com/92647313/143269712-70a96ef3-38d8-46f9-b361-8eb2e07a8c94.png',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      featured: false,
      category: 'Frontend',
      duration: '3 days',
      team: '1 developers',
      role: 'Frontend Lead'
    },
  ];

  const categories = ['all', 'Full Stack', 'Frontend', 'AI/ML'];
  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-20 bg-subtle-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-foreground text-glow">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-6xl mx-auto text-justify">
            A curated collection of my recent work, demonstrating innovative solutions, technical expertise, and creative problem-solving. These projects highlight my ability to build scalable applications, intuitive interfaces, and AI-integrated features, showcasing both technical skill and practical impact.
          </p>
        </div>

        {/* Filter and View Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(category)}
                className="capitalize hover-scale transition-spring"
              >
                <Filter className="h-4 w-4 mr-1" />
                {category}
              </Button>
            ))}
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="hover-scale transition-spring"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('list')}
              className="hover-scale transition-spring"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {filteredProjects.filter(p => p.featured).map((project, index) => (
            <Card 
              key={index} 
              className="group card-project hover-tilt hover-shine overflow-hidden cursor-pointer transition-spring"
              style={{ animationDelay: `${index * 200}ms` }}
              onClick={() => openModal(project)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover transition-spring group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                
                {/* Floating Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-smooth transform translate-y-2 group-hover:translate-y-0">
                  <Button size="sm" variant="secondary" className="backdrop-blur-sm bg-white/20 hover:bg-white/30 border-white/30">
                    <Github className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="backdrop-blur-sm bg-white/20 hover:bg-white/30 border-white/30">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-smooth">
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                    {project.category}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl text-foreground flex items-center justify-between group-hover:text-gradient transition-smooth">
                  {project.title}
                  <ArrowRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-smooth transform translate-x-2 group-hover:translate-x-0" />
                </CardTitle>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 4).map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs hover:bg-primary/10 transition-smooth">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.technologies.length - 4} more
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{project.duration}</span>
                  <span>{project.team}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Other Projects */}
        <div className={viewMode === 'grid' ? "grid md:grid-cols-2 gap-6" : "space-y-4"}>
          {filteredProjects.filter(p => !p.featured).map((project, index) => (
            <Card 
              key={index} 
              className={`group card-gradient hover-lift cursor-pointer transition-spring ${
                viewMode === 'list' ? 'flex flex-row' : ''
              }`}
              style={{ animationDelay: `${(filteredProjects.filter(p => p.featured).length + index) * 100}ms` }}
              onClick={() => openModal(project)}
            >
              {viewMode === 'list' && (
                <div className="w-32 h-32 flex-shrink-0">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover rounded-l-lg group-hover:scale-105 transition-smooth"
                  />
                </div>
              )}
              
              <div className="flex-1">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-foreground flex items-center justify-between group-hover:text-gradient transition-smooth">
                    {project.title}
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-primary/10">
                        <Github className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-primary/10">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardTitle>
                  {project.category && (
                    <Badge variant="outline" className="w-fit text-xs">
                      {project.category}
                    </Badge>
                  )}
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{project.duration}</span>
                    <span>{project.role}</span>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="hover-glow hover-scale transition-spring group">
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-smooth" />
          </Button>
        </div> */}
      </div>

      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Projects;