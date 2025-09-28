import { Calendar, MapPin, Building2, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const Experience = () => {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  const experiences = [
    {
      title: 'FrontEnd Developer',
      company: 'Koshys Group of Institution and Management Studies',
      location: 'Bangalore, India',
      period: 'Jan-Aug 2024',
      description: 'An internship focused on developing and optimizing web applications, enhancing user interfaces, and collaborating with cross-functional teams to deliver high-quality software solutions.',
      achievements: [
        'Increased application performance by 40%',
        'The website traffic increased by 25% through SEO optimization',
        'Implemented Theory concepts into practical applications'
      ],
      technologies: ['React', 'JavaScript', 'CSS', 'HTML', 'Git'],
      type: 'work Remote'
    },
    {
      title: 'AI and ML Intern',
      company: 'LUEURTECH SOFTWARE SOLUTIONS PVT. LTD.',
      location: 'Bangalore, India',
      period: 'Jan 2024 - June 2024',
      description: 'Developed machine learning models to solve real-world problems, collaborated with data scientists to analyze large datasets, and contributed to the deployment of AI solutions in production environments.',
      achievements: [
        'Built and deployed 3 machine learning models',
        'Developed Facial recognition system with 95% accuracy',
        'Implemented data preprocessing techniques that improved model accuracy by 15%'
      ],
      technologies: ['Python','ML','TensorFlow', 'Pandas', 'NumPy', 'Coloab',],
      type: 'work onsite'
    },{
      title: 'Master of Computer Applications',
      company: 'Cambridge Institute of Technology,India',
      location: 'Bangalore, India',
      period: '2024 - Present',
      description: 'Pursuing a Master of Computer Applications with a focus on advanced software development, data science, and machine learning.',
      achievements: [
        'Won 2nd place in IT Tech Master',
        'Working on Research paper on AI and ML',
        'Member of the SSSSO Organization'
      ],
      technologies: ['Algorithms', 'Data Structures', 'Machine Learning', 'Distributed Systems','Cyber Security'],
      type: 'Education'
    },
    {
      title: 'Bachelore of Computer Applications',
      company: 'Koshys Group of Institution and Management Studies',
      location: 'Bangalore, India',
      period: '2021 - 2024',
      description: 'Completed a Bachelor of Computer Applications degree, gaining a solid foundation in computer science principles, programming languages, and software development methodologies.',
      achievements: [
        'Worked as Frontend Developer Intern at Koshys Group',
        '2nd Topper in the college',
        'Organized and participated in various tech fests and coding competitions'
      ],
      technologies: ['c++', 'Java', 'Database Management', 'Web Development', 'Networking'],
      type: 'Education'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background" ref={elementRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className={`transition-smooth duration-1000 ${
            isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Experience & Education
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My journey through professional development and academic excellence
            </p>
          </div>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary-glow opacity-30 transform md:-translate-x-0.5" />
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center transition-smooth duration-1000 ${
                  isVisible ? 'animate-fade-in opacity-100' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-primary to-accent rounded-full transform -translate-x-2 md:-translate-x-2 z-10 shadow-glow" />
                
                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'} ml-16 md:ml-0`}>
                  <Card className={`card-gradient hover-lift group ${exp.type === 'work' ? 'border-primary/20' : 'border-accent/20'}`}>
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className={`p-2 rounded-lg ${exp.type === 'work' ? 'bg-primary/10' : 'bg-accent/10'} group-hover:scale-110 transition-smooth`}>
                          {exp.type === 'work' ? (
                            <Building2 className={`h-5 w-5 ${exp.type === 'work' ? 'text-primary' : 'text-accent'}`} />
                          ) : (
                            <Award className="h-5 w-5 text-accent" />
                          )}
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-muted-foreground text-sm mb-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            {exp.period}
                          </div>
                          <div className="flex items-center text-muted-foreground text-sm">
                            <MapPin className="h-4 w-4 mr-1" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                      
                      <CardTitle className="text-xl text-foreground mb-1">
                        {exp.title}
                      </CardTitle>
                      <p className={`font-medium ${exp.type === 'work' ? 'text-primary' : 'text-accent'}`}>
                        {exp.company}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2">Key Achievements:</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <span 
                            key={i}
                            className={`px-2 py-1 text-xs rounded-full font-medium transition-smooth hover:scale-105 ${
                              exp.type === 'work' 
                                ? 'bg-primary/10 text-primary hover:bg-primary/20' 
                                : 'bg-accent/10 text-accent hover:bg-accent/20'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;