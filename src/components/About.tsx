import { Award, Code, Coffee, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import profileImage from '@/assets/profile-avatar.jpg';

const About = () => {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  const stats = [
    { icon: Code, label: 'Projects Completed', value: '50+' },
    { icon: Users, label: 'Happy Clients', value: '25+' },
    { icon: Award, label: 'Awards Won', value: '8' },
    { icon: Coffee, label: 'Cups of Coffee', value: '1000+' },
  ];

  return (
    <section id="about" className="py-20 bg-subtle-gradient" ref={elementRef}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={`transition-smooth duration-1000 ${
            isVisible ? 'animate-slide-in-left opacity-100' : 'opacity-0 translate-x-[-30px]'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm a passionate full-stack developer with over 5 years of experience creating 
              digital solutions that make a difference. I specialize in modern web technologies 
              and have a keen eye for design and user experience.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or mentoring aspiring developers in the community.
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="card-gradient hover-lift">
                  <CardContent className="p-4 text-center">
                    <stat.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Profile Image */}
          <div className={`transition-smooth duration-1000 delay-200 ${
            isVisible ? 'animate-slide-in-right opacity-100' : 'opacity-0 translate-x-[30px]'
          }`}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-hero rounded-full opacity-20 animate-pulse-slow" />
              <img 
                src={profileImage} 
                alt="Profile" 
                className="relative w-80 h-80 rounded-full object-cover mx-auto shadow-glow"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;