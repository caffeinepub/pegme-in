import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { PRICE_PER_SLAB, formatPrice } from '@/lib/pricing';

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="container py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="secondary" className="w-fit">
                Your Last-Minute Party Solution
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Professional Butler & Waiter Services{' '}
                <span className="text-primary">On Demand</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Need help with your outdoor party or event? Book a professional butler or waiter for just{' '}
                <span className="font-bold text-foreground">{formatPrice(PRICE_PER_SLAB)} per 3-hour slab</span>.
                We bring the essentials, you enjoy the party!
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="gap-2">
                  <Link to="/book">
                    Book Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/organizing-essentials">Event Services</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/pegme-hero.dim_1600x900.png"
                alt="Professional party service"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Pegme.in?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make your events stress-free with professional service and essential party supplies
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <Clock className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Flexible Time Slabs</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Book 3-hour service slots that fit your schedule. Morning, afternoon, evening, or night.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Professional Staff</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Trained butlers and waiters ready to serve your guests with excellence.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Sparkles className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Party Essentials</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Heating console, water dispenser, and disposables included for outdoor events.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CheckCircle2 className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Easy Ordering</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Book online and share your items list via WhatsApp. Simple and convenient.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From staff to full event production, we've got you covered
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <CardTitle>Butler & Waiter Service</CardTitle>
                <div className="text-3xl font-bold text-primary">{formatPrice(PRICE_PER_SLAB)}</div>
                <CardDescription>per 3-hour slab</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Professional butler or waiter</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Party essentials available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Food combo options</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>WhatsApp ordering support</span>
                  </li>
                </ul>
                <Button asChild className="w-full">
                  <Link to="/book">Book Service</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <CardTitle>Food & Catering</CardTitle>
                <CardDescription>Coming Soon</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Veg & Non-veg platters</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Custom menu items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Party packages</span>
                  </li>
                </ul>
                <Button asChild className="w-full" variant="outline">
                  <Link to="/book">Pre-order Now</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <CardTitle>Event Production</CardTitle>
                <CardDescription>Full-service solutions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Venue booking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Sound, lighting & stage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Branding & advertising</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Event management teams</span>
                  </li>
                </ul>
                <Button asChild className="w-full">
                  <Link to="/organizing-essentials">Request Quote</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make Your Event Perfect?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Book your butler or waiter service now and let us handle the details while you enjoy your party!
          </p>
          <Button asChild size="lg" variant="secondary" className="gap-2">
            <Link to="/book">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

