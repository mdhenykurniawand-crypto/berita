
import Image from "next/image"
import Link from "next/link"
import { Calendar, User, ArrowRight } from "lucide-react"
import { NewsArticle } from "@/app/lib/news-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

interface NewsCardProps {
  article: NewsArticle
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <Link href={`/news/${article.id}`} className="block group h-full">
      <Card className="h-full flex flex-col overflow-hidden border-none shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={article.imageHint}
          />
          <div className="absolute top-4 left-4">
            <Badge className="bg-primary/90 backdrop-blur-sm border-none shadow-sm">
              {article.category}
            </Badge>
          </div>
        </div>
        <CardContent className="flex-1 p-6">
          <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(article.publishedAt).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {article.author}
            </span>
          </div>
          <h3 className="text-xl font-headline font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-3">
            {article.snippet}
          </p>
        </CardContent>
        <CardFooter className="px-6 pb-6 pt-0 mt-auto">
          <span className="text-sm font-semibold text-primary flex items-center gap-1">
            Read Full Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  )
}
