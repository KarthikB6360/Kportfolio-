import { Trophy, Star, Medal, Zap, Users, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const Achievements = () => {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  const achievements = [
    {
      icon: Trophy,
      title: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      date: '2023',
      description: 'Professional level certification for developing applications on AWS',
      color: 'primary',
      badge: 'https://images.unsplash.com/photo-1569605803663-e12352e5a3e9?w=100&h=100&fit=crop&crop=center'
    },
    {
      icon: Star,
      title: 'React Advanced Certification',
      issuer: 'Meta',
      date: '2023',
      description: 'Advanced React patterns and performance optimization',
      color: 'accent',
      badge: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&h=100&fit=crop&crop=center'
    },
    {
      icon: Medal,
      title: 'Best Innovation Award',
      issuer: 'TechCorp Solutions',
      date: '2022',
      description: 'Recognition for developing groundbreaking UI component library',
      color: 'accent-secondary',
      badge: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop&crop=center'
    },
    {
      icon: Zap,
      title: 'Google Cloud Professional',
      issuer: 'Google Cloud',
      date: '2022',
      description: 'Cloud architecture and development expertise',
      color: 'primary',
      badge: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100&h=100&fit=crop&crop=center'
    },
    {
      icon: Users,
      title: 'Team Leadership Excellence',
      issuer: 'Digital Innovations Inc',
      date: '2021',
      description: 'Outstanding leadership in managing cross-functional teams',
      color: 'accent',
      badge: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=100&fit=crop&crop=center'
    },
    {
      icon: Target,
      title: 'Open Source Contributor',
      issuer: 'GitHub',
      date: '2020-Present',
      description: 'Active contributor to major open source projects',
      color: 'primary',
      badge: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=100&h=100&fit=crop&crop=center'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'accent-secondary':
        return 'bg-accent-secondary/10 text-accent-secondary border-accent-secondary/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <section id="achievements" className="py-20 bg-subtle-gradient" ref={elementRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className={`transition-smooth duration-1000 ${
            isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Achievements & Certifications
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Recognition and certifications that showcase my expertise and dedication
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <Card 
              key={index}
              className={`card-gradient hover-lift hover-shine group transition-smooth duration-500 ${
                isVisible ? 'animate-scale-in opacity-100' : 'opacity-0 scale-90'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl ${getColorClasses(achievement.color)} group-hover:scale-110 transition-smooth`}>
                    <achievement.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1 group-hover:text-gradient transition-smooth">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      {achievement.issuer}
                    </p>
                    <p className="text-xs text-muted-foreground font-medium">
                      {achievement.date}
                    </p>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {achievement.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${getColorClasses(achievement.color)}`}>
                    Certified
                  </div>
                  <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center group-hover:scale-110 transition-smooth">
                    <achievement.icon className={`h-5 w-5 ${
                      achievement.color === 'primary' ? 'text-primary' : 
                      achievement.color === 'accent' ? 'text-accent' : 'text-accent-secondary'
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '6+', label: 'Certifications' },
            { value: '50+', label: 'Projects Completed' },
            { value: '25+', label: 'Happy Clients' },
            { value: '3', label: 'Awards Won' }
          ].map((stat, index) => (
            <div 
              key={index}
              className={`text-center transition-smooth duration-1000 ${
                isVisible ? 'animate-fade-in opacity-100' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(achievements.length * 150) + (index * 100)}ms` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;