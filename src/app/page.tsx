import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Rocket, Bot, BarChart, FileText, Briefcase } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const landingHeroImage = PlaceHolderImages.find(img => img.id === 'landing-hero');
const featureAiChatImage = PlaceHolderImages.find(img => img.id === 'feature-ai-chat');
const featureInsightsImage = PlaceHolderImages.find(img => img.id === 'feature-insights');
const featureReportsImage = PlaceHolderImages.find(img => img.id === 'feature-reports');

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI-Powered HR Chat',
    description: 'Instant answers to your HR questions. Our AI assistant is available 24/7 to help you with your queries.',
    image: featureAiChatImage,
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Data-Driven Insights',
    description: 'Leverage AI to get deep insights into payroll trends, attendance patterns, and workforce analytics.',
    image: featureInsightsImage,
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Automated Reporting',
    description: 'Generate beautiful, comprehensive reports for payroll, performance, and compliance with a single click.',
    image: featureReportsImage,
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="font-headline">PayrollZen AI</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="container grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl font-headline">
              Intelligent Payroll,
              <br />
              <span className="text-primary">Effortless Management.</span>
            </h1>
            <p className="max-w-2xl mx-auto lg:mx-0 text-lg text-muted-foreground">
              Welcome to PayrollZen AI, the future of payroll systems. We blend cutting-edge AI with intuitive design to make managing your workforce simpler, smarter, and more efficient.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild>
                <Link href="/signup">
                  <Rocket className="mr-2" />
                  Start Free Trial
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            {landingHeroImage && (
              <Image
                src={landingHeroImage.imageUrl}
                alt={landingHeroImage.description}
                width={1200}
                height={800}
                data-ai-hint={landingHeroImage.imageHint}
                className="rounded-xl shadow-2xl"
              />
            )}
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-card border-y">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold md:text-4xl font-headline">Why PayrollZen AI?</h2>
              <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
                Discover the features that set us apart and will revolutionize your payroll process.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="flex flex-col text-center transition-transform transform hover:-translate-y-2">
                  <CardContent className="p-8 flex-1 flex flex-col items-center">
                    {feature.icon}
                    <h3 className="text-xl font-bold mt-6 mb-2 font-headline">{feature.title}</h3>
                    <p className="text-muted-foreground flex-1">{feature.description}</p>
                    <Button variant="link" className="mt-4">
                      Learn more &rarr;
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-muted">
        <div className="container py-8 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} PayrollZen AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
