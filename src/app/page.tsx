import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, Bot, BarChart, FileText } from 'lucide-react';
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
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Rocket className="h-6 w-6 text-primary" />
            <span className="font-headline">optai</span>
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
        <section className="relative w-full py-20 md:py-32 lg:py-40">
            <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[10px_10px] [mask-image:linear-gradient(to_bottom,white,transparent)] dark:bg-grid-slate-400/[0.05] dark:bg-[10px_10px] dark:[mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
            <div className="container relative flex flex-col items-center justify-center gap-8 text-center">
                <div className="bg-primary/10 text-primary-600 inline-block rounded-full px-4 py-1.5 text-sm font-medium">
                    Built for the Future of Work
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
                    Intelligent Payroll,
                    <br />
                    <span className="relative inline-block">
                        <span className="absolute -inset-2 block -skew-y-3 bg-primary" aria-hidden="true"></span>
                        <span className="relative text-primary-foreground">Effortless Management.</span>
                    </span>
                </h1>
                <p className="max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
                    Welcome to optai, the future of payroll systems. We blend cutting-edge AI with intuitive design to make managing your workforce simpler, smarter, and more efficient.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </section>

        <section id="features" className="py-16 md:py-24 bg-card/50">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold md:text-4xl font-headline">Why optai?</h2>
              <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
                Discover the features that set us apart and will revolutionize your payroll process.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="group relative overflow-hidden rounded-xl border bg-background text-left transition-all hover:border-primary/50 hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                        {feature.icon}
                    </div>
                    <CardTitle className="text-xl font-bold font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                   <div className="p-6 pt-0">
                     <Button variant="link" className="p-0">
                      Learn more &rarr;
                    </Button>
                   </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-muted/50 border-t">
        <div className="container py-8 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} optai. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
