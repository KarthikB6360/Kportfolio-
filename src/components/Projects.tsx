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
      description: 'A full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include real-time inventory management, secure payments, and responsive design.',
      longDescription: 'Built a comprehensive e-commerce platform from scratch with advanced features including real-time inventory tracking, secure payment processing, user authentication, and administrative dashboard. The platform handles thousands of transactions daily and provides a seamless shopping experience across all devices.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis', 'AWS'],
      featured: true,
      category: 'Full Stack',
      duration: '6 months',
      team: '4 developers',
      role: 'Lead Developer',
      challenges: [
        'Implementing real-time inventory synchronization across multiple warehouses',
        'Optimizing database queries for high-traffic periods like Black Friday',
        'Building a scalable microservices architecture'
      ],
      outcomes: [
        'Achieved 99.9% uptime during peak traffic',
        'Reduced page load times by 60%',
        'Processed $2M+ in transactions in first year'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=400&h=300&fit=crop'
      ]
    },
    {
      title: 'AI Chat Application',
      description: 'Real-time chat application powered by AI with natural language processing capabilities, message encryption, and multi-platform support.',
      longDescription: 'Developed an intelligent chat application that leverages advanced AI models for natural language understanding and response generation. Features include end-to-end encryption, real-time messaging, and cross-platform compatibility.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['Next.js', 'OpenAI', 'WebSocket', 'PostgreSQL', 'Prisma', 'Docker'],
      featured: true,
      category: 'AI/ML',
      duration: '4 months',
      team: '3 developers',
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
      title: 'Portfolio Website',
      description: 'A stunning portfolio website with smooth animations, dark mode support, and optimized performance. Built with modern web technologies.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      featured: false,
      category: 'Frontend',
      duration: '2 months',
      team: 'Solo project',
      role: 'Full Stack Developer'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, team collaboration features, and productivity analytics.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['Vue.js', 'Firebase', 'Chart.js', 'PWA'],
      featured: false,
      category: 'Frontend',
      duration: '3 months',
      team: '2 developers',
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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions that push the boundaries of web development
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

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="hover-glow hover-scale transition-spring group">
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-smooth" />
          </Button>
        </div>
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