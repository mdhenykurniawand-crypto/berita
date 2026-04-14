
"use client"

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Calendar, User, ArrowLeft, Share2, Sparkles, Clock, Bookmark } from 'lucide-react'
import { NEWS_ARTICLES } from '@/app/lib/news-data'
import { summarizeNewsArticle } from '@/ai/flows/ai-news-summaries'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from '@/hooks/use-toast'

export default function ArticleDetail() {
  const { id } = useParams()
  const router = useRouter()
  const article = NEWS_ARTICLES.find(a => a.id === id)
  
  const [summary, setSummary] = React.useState<string | null>(null)
  const [isSummarizing, setIsSummarizing] = React.useState(false)

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-headline font-bold mb-4">Article Not Found</h1>
        <Button onClick={() => router.push('/news')}>Back to News</Button>
      </div>
    )
  }

  const handleSummarize = async () => {
    if (summary) return
    
    setIsSummarizing(true)
    try {
      const result = await summarizeNewsArticle({ articleText: article.content })
      setSummary(result.summary)
    } catch (error) {
      console.error("Failed to summarize:", error)
      toast({
        title: "AI Analysis Failed",
        description: "We couldn't generate a summary at this time. Please try again later.",
        variant: "destructive"
      })
    } finally {
      setIsSummarizing(false)
    }
  }

  return (
    <article className="pb-20">
      {/* Header / Hero */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-6 py-12 space-y-6">
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:text-primary -ml-4"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Articles
          </Button>

          <div className="space-y-4">
            <Badge className="bg-primary text-white font-bold py-1 px-3">
              {article.category}
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-headline font-bold leading-tight tracking-tight">
              {article.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed">
              {article.snippet}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t">
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {article.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-bold text-foreground">{article.author}</p>
                  <p>Senior Correspondent</p>
                </div>
              </div>
              <div className="hidden sm:block h-8 w-px bg-border"></div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(article.publishedAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>6 min read</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="rounded-full">
                <Bookmark className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-12 space-y-12">
        {/* Main Image */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority
            data-ai-hint={article.imageHint}
          />
        </div>

        {/* AI Summary Tool */}
        <div className="bg-secondary p-8 rounded-2xl border border-primary/10 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg">AI Insight Summary</h3>
                <p className="text-sm text-muted-foreground">Quickly grasp the essential points</p>
              </div>
            </div>
            {!summary && !isSummarizing && (
              <Button onClick={handleSummarize} className="bg-primary hover:bg-primary/90 font-bold">
                Generate Summary
              </Button>
            )}
          </div>

          {isSummarizing && (
            <div className="space-y-3 pt-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[90%]" />
              <Skeleton className="h-4 w-[95%]" />
            </div>
          )}

          {summary && (
            <div className="pt-4 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="bg-white p-6 rounded-xl border-l-4 border-accent shadow-sm">
                <p className="text-lg leading-relaxed italic text-foreground/90 font-medium">
                  "{summary}"
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                AI summaries are generated by our proprietary TrenGlobal Insight Engine.
              </p>
            </div>
          )}
        </div>

        {/* Article Body Content */}
        <div className="prose prose-lg max-w-none">
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-foreground/90 drop-cap">
              {article.content}
            </p>
            <p className="text-xl leading-relaxed text-foreground/90">
              As we look toward the future, the implications of these developments continue to echo across industries. The intersection of policy, innovation, and global sentiment remains the most critical zone for understanding where we are headed next.
            </p>
            <div className="bg-blue-50 border-l-4 border-primary p-8 rounded-r-xl my-10">
              <p className="text-2xl font-headline font-bold text-primary italic leading-tight">
                "The most reliable way to predict the future is to create it, through understanding and persistent analysis of our current global landscape."
              </p>
              <p className="text-sm font-bold text-primary mt-4">— Global Perspective Team</p>
            </div>
            <p className="text-xl leading-relaxed text-foreground/90">
              For professionals and decision-makers, staying ahead of these curves is not just an advantage—it is a necessity in an interconnected world where a single development on one continent can shift markets on another.
            </p>
          </div>
        </div>

        <Separator className="my-12" />

        {/* Recommendations */}
        <div className="space-y-6">
          <h3 className="text-2xl font-headline font-bold">You Might Also Like</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWS_ARTICLES.filter(a => a.id !== id).slice(0, 2).map(rec => (
              <Link key={rec.id} href={`/news/${rec.id}`} className="flex gap-4 group p-4 rounded-xl border hover:border-primary/20 hover:bg-white transition-all shadow-sm hover:shadow-md">
                <div className="relative h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src={rec.imageUrl}
                    alt={rec.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform"
                    data-ai-hint={rec.imageHint}
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{rec.category}</span>
                  <h4 className="font-headline font-bold text-sm leading-tight group-hover:text-primary transition-colors">
                    {rec.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
