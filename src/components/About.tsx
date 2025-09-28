import { Award, Code, Coffee, Hand, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import profileImage from '@/assets/profile.jpg';

const About = () => {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  const stats = [
    { icon: Code, label: 'Projects Completed', value: '15+' },
    { icon: Users, label: 'Happy Clients', value: '20+' },
    { icon: Award, label: 'Awards Won', value: '8' },
    { icon: Hand, label: 'Dedication', value: '100+' },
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
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-justify">
              I’m Karthik B, a passionate Python developer and MCA student at Cambridge Institute of Technology, Bangalore. 
              I build scalable applications with clean, efficient code and love integrating AI-powered features to create 
              intuitive user experiences. Beyond coding, I enjoy mentoring, creative problem-solving, and contributing to 
              tech communities. I thrive on innovation, collaboration, and delivering projects that make an impact.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-justify">
              With experience in Python, web development, data analysis, and automation, I turn complex problems 
              into elegant, maintainable solutions. I enjoy learning new technologies, participating in hackathons,
               and taking on challenges that push me to innovate and grow—both as a developer and as a contributor 
               to the tech community.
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
                className="relative w-80 h-90 rounded-full object-cover mx-auto shadow-glow"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;