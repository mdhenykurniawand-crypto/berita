
"use client"

import * as React from 'react'
import { Search, Filter, X } from 'lucide-react'
import { NEWS_ARTICLES, CATEGORIES } from '@/app/lib/news-data'
import { NewsCard } from '@/components/news-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'

export default function NewsListing() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedCategory, setSelectedCategory] = React.useState('All')

  const filteredArticles = NEWS_ARTICLES.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         article.snippet.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Latest Insight News</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Browse our full collection of reporting and analysis from across the globe.
        </p>
      </header>

      {/* Filter Section */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search news articles..." 
            className="pl-10 h-12 bg-background border-blue-100 focus:ring-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-[200px] h-12 border-blue-100">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Category" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {(searchQuery || selectedCategory !== 'All') && (
            <Button 
              variant="ghost" 
              className="h-12 px-3 text-muted-foreground hover:text-destructive"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('All')
              }}
            >
              <X className="h-5 w-5 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="inline-flex p-4 bg-muted rounded-full">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-headline font-bold">No results found</h3>
            <p className="text-muted-foreground">
              We couldn't find any articles matching your search terms. Try different keywords or filters.
            </p>
            <Button variant="outline" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
              Reset Filters
            </Button>
          </div>
        )}
      </div>

      {/* Pagination Placeholder */}
      {filteredArticles.length > 0 && (
        <div className="flex justify-center pt-8">
          <div className="flex gap-2">
            <Button variant="outline" disabled>Previous</Button>
            <Button variant="default" className="bg-primary">1</Button>
            <Button variant="outline">2</Button>
            <Button variant="outline">3</Button>
            <Button variant="outline">Next</Button>
          </div>
        </div>
      )}
    </div>
  )
}
