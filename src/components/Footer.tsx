import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/KarthikB6360', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/karthikbo1/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:Karthikvbamacros@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="py-12 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold text-gradient mb-2">Karthik</h3>
            <p className="text-secondary-foreground/80">
              Creating exceptional digital experiences
            </p>
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                aria-label={link.label}
                className="p-3 bg-secondary-foreground/10 rounded-full hover:bg-secondary-foreground/20 transition-smooth hover:scale-110"
              >
                <link.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-secondary-foreground/60 flex items-center justify-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 animate-pulse" /> by Karthik B
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;