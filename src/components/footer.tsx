import Link from 'next/link';
import { Twitter, Instagram, Linkedin } from 'lucide-react';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
];

const Footer = () => {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <Logo />
            <p className="mt-4 text-muted-foreground max-w-sm">
              Innovating digital experiences from the heart of Tanzania.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Button asChild key={link.name} variant="ghost" size="icon" className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
                <Link href={link.href}>
                  <link.icon className="w-5 h-5" />
                  <span className="sr-only">{link.name}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Savanna Edge. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
