
import Image from 'next/image';
import { Globe, Users, Award, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero */}
      <section className="bg-white border-b py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
            Our Mission is <span className="text-primary">Clarity</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Founded in 2018, TrenGlobal Insight was created to bridge the gap between breaking news and meaningful understanding of our interconnected world.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://picsum.photos/seed/about-office/1200/900"
            alt="TrenGlobal Office"
            fill
            className="object-cover"
            data-ai-hint="office building"
          />
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-headline font-bold">Global Reporting, Local Impact</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that global news is inherently local. What happens in a silicon foundry in Taiwan or a wheat field in Ukraine affects lives in New York, Jakarta, and London. 
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our network of over 200 correspondents works around the clock to ensure our reporting is not only fast but deeply context-aware.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="bg-blue-50 p-3 h-fit rounded-lg text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold">Trustworthy</h4>
                <p className="text-sm text-muted-foreground">Rigorous fact-checking and multiple source verification.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-cyan-50 p-3 h-fit rounded-lg text-accent">
                <Globe className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold">Independent</h4>
                <p className="text-sm text-muted-foreground">Owned and operated independently of political interests.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-purple-50 p-3 h-fit rounded-lg text-purple-600">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold">Diverse</h4>
                <p className="text-sm text-muted-foreground">Perspectives from every continent and background.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-orange-50 p-3 h-fit rounded-lg text-orange-600">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold">Award Winning</h4>
                <p className="text-sm text-muted-foreground">Recognized for excellence in investigative journalism.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="bg-primary text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-headline font-bold">200+</div>
            <div className="text-blue-200 uppercase tracking-widest text-xs font-bold">Correspondents</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-headline font-bold">45</div>
            <div className="text-blue-200 uppercase tracking-widest text-xs font-bold">Major Cities</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-headline font-bold">12M</div>
            <div className="text-blue-200 uppercase tracking-widest text-xs font-bold">Monthly Readers</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-headline font-bold">15</div>
            <div className="text-blue-200 uppercase tracking-widest text-xs font-bold">Global Awards</div>
          </div>
        </div>
      </section>
    </div>
  );
}
