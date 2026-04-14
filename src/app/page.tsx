
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, TrendingUp, Globe, Sparkles } from 'lucide-react';
import { NEWS_ARTICLES } from '@/app/lib/news-data';
import { NewsCard } from '@/components/news-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const featuredArticle = NEWS_ARTICLES[0];
  const recentArticles = NEWS_ARTICLES.slice(1, 4);

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="relative w-full min-h-[500px] flex items-center justify-center overflow-hidden bg-primary px-6 py-20 text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/newshero/1920/1080"
            alt="Global News"
            fill
            className="object-cover opacity-20"
            priority
            data-ai-hint="global business"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl text-center space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Badge className="bg-accent text-accent-foreground font-bold px-4 py-1.5 mb-2 hover:bg-accent/90">
            TRENDING NOW
          </Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight tracking-tight">
            Perspective Matters in a <br />
            <span className="text-accent">Rapidly Evolving</span> World
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Stay informed with expert analysis, global insights, and the deep stories behind the headlines.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 font-bold" asChild>
              <Link href="/news">Explore Stories</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 font-bold" asChild>
              <Link href="/about">About Insight</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="max-w-7xl mx-auto w-full px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-xl shadow-lg border p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 border-b md:border-b-0 md:border-r pb-6 md:pb-0 pr-0 md:pr-8">
            <div className="bg-blue-50 p-3 rounded-full text-primary">
              <Globe className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-headline font-bold">Global Network</h3>
              <p className="text-sm text-muted-foreground">Reporting from 24 countries worldwide.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 border-b md:border-b-0 md:border-r pb-6 md:pb-0 pr-0 md:pr-8">
            <div className="bg-cyan-50 p-3 rounded-full text-accent">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-headline font-bold">In-Depth Analysis</h3>
              <p className="text-sm text-muted-foreground">Beyond the headlines, finding the why.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="bg-purple-50 p-3 rounded-full text-purple-600">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-headline font-bold">AI Summaries</h3>
              <p className="text-sm text-muted-foreground">Quick insights powered by advanced AI.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured News Section */}
      <section className="max-w-7xl mx-auto w-full px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold">Editor's Picks</h2>
            <p className="text-muted-foreground">Handpicked global stories of significance.</p>
          </div>
          <Link href="/news" className="text-primary font-bold flex items-center gap-1 hover:underline">
            View All News <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Featured */}
          <Link href={`/news/${featuredArticle.id}`} className="group">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-sm bg-white">
              <Image
                src={featuredArticle.imageUrl}
                alt={featuredArticle.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint={featuredArticle.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 space-y-3">
                <Badge className="bg-accent text-accent-foreground font-bold">
                  {featuredArticle.category}
                </Badge>
                <h3 className="text-3xl md:text-4xl font-headline font-bold text-white leading-tight group-hover:text-accent transition-colors">
                  {featuredArticle.title}
                </h3>
                <p className="text-white/80 line-clamp-2 max-w-xl">
                  {featuredArticle.snippet}
                </p>
              </div>
            </div>
          </Link>

          {/* Side Features */}
          <div className="grid grid-cols-1 gap-6">
            {recentArticles.map((article) => (
              <Link key={article.id} href={`/news/${article.id}`} className="flex gap-4 group bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={article.imageHint}
                  />
                </div>
                <div className="flex flex-col justify-center gap-1">
                  <span className="text-primary text-xs font-bold uppercase tracking-wider">{article.category}</span>
                  <h4 className="font-headline font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                    {article.title}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {article.snippet}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-white border-y py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
            <Globe className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Join 50,000+ Readers Globally</h2>
          <p className="text-lg text-muted-foreground">
            Get curated insights on the week's most important global developments, delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary outline-none transition-all"
            />
            <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold px-8">
              Join Insight
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            No spam. Unsubscribe at any time. Read our Privacy Policy.
          </p>
        </div>
      </section>
    </div>
  );
}
