import { 
  Code2, 
  Database, 
  Palette, 
  Smartphone, 
  Globe, 
  Zap,
  Layout,
  GitBranch
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend Web Technologies',
      skills: ['HTML5', 'JavaScript', 'CSS3', 'WebGL','React'],
      description: 'Building responsive, interactive user interfaces with modern frameworks',
    },
    {
      icon: Database,
      title: 'Backend Development',
      skills: ['SQL', 'Python', 'Django', 'MongoDB'],
      description: 'Scalable server-side applications and database architecture',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      description: 'Creating intuitive and visually appealing user experiences',
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      skills: ['Java', 'Kotlin', 'Android'],
      description: 'Cross-platform mobile applications with native performance',
    },
    {
      icon: Globe,
      title: 'Data Science & AI',
      skills: ['Python', 'Machine Learning', 'Data Visualization', 'Pandas', 'NumPy'],
      description: 'Smart data-driven solutions and predictive modeling',
    },
    {
      icon: GitBranch,
      title: 'DevOps & Tools',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD'],
      description: 'Development workflows and cloud infrastructure management',
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building exceptional digital experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="card-gradient hover-lift group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {category.title}
                  </CardTitle>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {category.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium hover:bg-primary/20 transition-smooth"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;