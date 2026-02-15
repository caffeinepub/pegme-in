import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Heart, MessageCircle } from 'lucide-react';
import Logo from '../brand/Logo';
import LoginButton from '../auth/LoginButton';
import ProfileSetupModal from '../auth/ProfileSetupModal';
import { useAuthz } from '@/hooks/useAuthz';
import { generateBusinessWhatsAppLink } from '@/lib/whatsapp';

export default function AppLayout() {
  const navigate = useNavigate();
  const { isAuthenticated, isPartner, isAdmin } = useAuthz();
  const whatsappContactLink = generateBusinessWhatsAppLink();

  return (
    <div className="min-h-screen flex flex-col">
      <ProfileSetupModal />
      
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center">
              <Logo />
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium transition-colors hover:text-primary">
                Home
              </Link>
              <Link to="/book" className="text-sm font-medium transition-colors hover:text-primary">
                Book Service
              </Link>
              <Link to="/organizing-essentials" className="text-sm font-medium transition-colors hover:text-primary">
                Event Services
              </Link>
              {isAuthenticated && (
                <Link to="/my-bookings" className="text-sm font-medium transition-colors hover:text-primary">
                  My Bookings
                </Link>
              )}
              {isPartner && (
                <Link to="/partner/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
                  Partner Dashboard
                </Link>
              )}
              {isAdmin && (
                <Link to="/admin/assignments" className="text-sm font-medium transition-colors hover:text-primary">
                  Admin
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="hidden md:flex gap-2"
            >
              <a href={whatsappContactLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span className="hidden lg:inline">WhatsApp: +91 96673 40704</span>
                <span className="lg:hidden">Chat</span>
              </a>
            </Button>
            {isAuthenticated && !isPartner && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate({ to: '/partner/onboard' })}
                className="hidden md:flex"
              >
                Become a Partner
              </Button>
            )}
            <LoginButton />
            
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-4 mt-8">
                  <a
                    href={whatsappContactLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-primary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <Link to="/" className="text-sm font-medium">
                    Home
                  </Link>
                  <Link to="/book" className="text-sm font-medium">
                    Book Service
                  </Link>
                  <Link to="/organizing-essentials" className="text-sm font-medium">
                    Event Services
                  </Link>
                  {isAuthenticated && (
                    <Link to="/my-bookings" className="text-sm font-medium">
                      My Bookings
                    </Link>
                  )}
                  {isPartner && (
                    <Link to="/partner/dashboard" className="text-sm font-medium">
                      Partner Dashboard
                    </Link>
                  )}
                  {isAdmin && (
                    <Link to="/admin/assignments" className="text-sm font-medium">
                      Admin
                    </Link>
                  )}
                  {isAuthenticated && !isPartner && (
                    <Link to="/partner/onboard" className="text-sm font-medium">
                      Become a Partner
                    </Link>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-muted/30">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
              <span>© {new Date().getFullYear()} Pegme.in. All rights reserved.</span>
              <a
                href={whatsappContactLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: +91 96673 40704</span>
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Heart className="h-4 w-4 fill-primary text-primary" />
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'pegme.in')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
