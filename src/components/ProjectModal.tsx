import { X, ExternalLink, Github, Calendar, Users, Zap } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Project {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  technologies: string[];
  featured: boolean;
  category?: string;
  duration?: string;
  team?: string;
  role?: string;
  challenges?: string[];
  outcomes?: string[];
  gallery?: string[];
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto card-gradient">
        <DialogHeader className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 hover:bg-destructive/10 hover:text-destructive"
            onClick={onClose}
          >
            {/* <X className="h-4 w-4" /> */}
          </Button>
          <DialogTitle className="text-2xl font-bold text-foreground pr-8">
            {project.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Hero Image */}
          <div className="relative overflow-hidden rounded-lg">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="space-y-2">
                {project.category && (
                  <Badge variant="secondary" className="bg-primary/20 text-primary">
                    {project.category}
                  </Badge>
                )}
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                  <Github className="h-4 w-4 mr-2" />
                  <a href='https://github.com/KarthikB6360'>
                  Code</a>
                </Button>
                {/* <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Live Demo
                </Button> */}
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Project Overview</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.longDescription || project.description}
                </p>
              </div>

              {project.challenges && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Key Challenges</h3>
                  <ul className="space-y-2">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start text-muted-foreground">
                        <Zap className="h-4 w-4 text-primary mr-2 mt-1 flex-shrink-0" />
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.outcomes && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Outcomes & Results</h3>
                  <ul className="space-y-2">
                    {project.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start text-muted-foreground">
                        <span className="w-2 h-2 bg-accent rounded-full mr-2 mt-2 flex-shrink-0" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {/* Project Info */}
              <div className="card-gradient p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-foreground mb-4">Project Info</h3>
                <div className="space-y-3">
                  {project.duration && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="text-foreground ml-1">{project.duration}</span>
                      </span>
                    </div>
                  )}
                  {project.team && (
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-muted-foreground mr-2" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Team:</span>
                        <span className="text-foreground ml-1">{project.team}</span>
                      </span>
                    </div>
                  )}
                  {project.role && (
                    <div className="flex items-center">
                      <Zap className="h-4 w-4 text-muted-foreground mr-2" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Role:</span>
                        <span className="text-foreground ml-1">{project.role}</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="text-xs hover:bg-primary/10 hover:border-primary/30 transition-smooth"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Gallery */}
          {project.gallery && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Project Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {project.gallery.map((image, index) => (
                  <div key={index} className="relative overflow-hidden rounded-lg group">
                    <img 
                      src={image} 
                      alt={`${project.title} screenshot ${index + 1}`}
                      className="w-full h-32 object-cover group-hover:scale-105 transition-smooth"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;