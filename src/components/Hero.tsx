import { ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-20 h-20 bg-primary/20 rounded-full animate-float blur-sm" />
        <div className="absolute top-40 right-32 w-32 h-32 bg-accent/15 rounded-full animate-float-delayed blur-sm" />
        <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-primary-glow/25 rounded-full animate-float blur-sm" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/2 left-10 w-4 h-4 bg-accent rounded-full animate-bounce-gentle" />
        <div className="absolute top-1/3 right-20 w-6 h-6 bg-primary-glow/40 rounded-full animate-pulse-slow" />
        <div className="absolute bottom-20 right-1/3 w-8 h-8 bg-accent-secondary/30 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5 animate-gradient-shift" />
        <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-primary/3 to-transparent animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-slide-up">
          {/* Main Title */}
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
              <span className="inline-block animate-fade-in">Karthik B</span>
            </h1>
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="text-gradient inline-block animate-fade-in" style={{ animationDelay: '0.5s' }}>
                Python Developer | Computer Science Graduate
              </span>
            </h1>
          </div>
          
          <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in" style={{ animationDelay: '1s' }}>
            <Sparkles className="h-5 w-5 text-accent animate-pulse-slow" />
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
              Python developer experienced in building production-grade applications used by 100+ users, skilled at creating scalable systems, intuitive UIs, and integrating AI-powered features.
            </p>
            <Sparkles className="h-5 w-5 text-primary-glow animate-pulse-slow" style={{ animationDelay: '2s' }} />
          </div>
          
          {/* Buttons */}
          <div className="flex gap-4 justify-center mb-12 animate-scale-in" style={{ animationDelay: '1.5s' }}>
            {/* Get In Touch */}
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/50 backdrop-blur-sm hover-glow transition-spring flex items-center"
              onClick={() => window.location.href = "mailto:karthikvbamacros@gmail.com?subject=Portfolio Inquiry&body=Hi Karthik,"}
            >
              <Mail className="mr-2 h-5 w-5 group-hover:animate-bounce-gentle" />
              Get In Touch
            </Button>

            {/* Resume */}
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/50 backdrop-blur-sm hover-glow transition-spring flex items-center"
            >
              <Sparkles className="mr-2 h-5 w-5 group-hover:animate-pulse-slow" />
              <a 
                href='https://drive.google.com/file/d/1LNC2qH9yDvupIoKF_ijCUA40G2gPddj4/view?usp=drivesdk' 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Resume
              </a> 
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 animate-fade-in" style={{ animationDelay: '2s' }}>
            <a 
              href="https://github.com/KarthikB6360" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white transition-spring hover:scale-125 interactive-element p-2 rounded-full hover:bg-white/10"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/karthikbo1/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white transition-spring hover:scale-125 interactive-element p-2 rounded-full hover:bg-white/10"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:karthikvbamacros@gmail.com" 
              className="text-white/80 hover:text-white transition-spring hover:scale-125 interactive-element p-2 rounded-full hover:bg-white/10"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/60 text-sm font-medium">Scroll to explore</span>
          <ArrowDown className="h-6 w-6 text-white/80" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
