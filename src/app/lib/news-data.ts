
export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  snippet: string;
  content: string;
  imageUrl: string;
  imageHint: string;
  publishedAt: string;
  author: string;
}

export const CATEGORIES = ['All', 'Technology', 'Business', 'World', 'Finance', 'Culture'];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: '1',
    title: 'The Future of Global Digital Infrastructure',
    category: 'Technology',
    snippet: 'Exploring how next-generation fiber optics and satellite constellations are reshaping connectivity in emerging markets.',
    content: 'Global digital infrastructure is at a tipping point. As demands for high-speed connectivity grow, companies are investing billions in undersea cables and low-earth orbit satellite networks. This transformation is not just about speed; it\'s about bringing billions of people into the digital economy for the first time. Experts predict that within the next decade, latency will become a relic of the past in most metropolitan areas, while rural regions will finally see parity in access. However, geopolitical tensions over data sovereignty and critical hardware supply chains remain significant hurdles to a truly unified global web.',
    imageUrl: 'https://picsum.photos/seed/tech/800/500',
    imageHint: 'technology innovation',
    publishedAt: '2024-05-15',
    author: 'Sarah Chen'
  },
  {
    id: '2',
    title: 'Market Shifts: The Rise of Sustainable Finance',
    category: 'Finance',
    snippet: 'Investors are increasingly prioritizing ESG criteria as sustainable funds outperform traditional benchmarks in 2024.',
    content: 'Sustainable finance is no longer a niche market. Environmental, Social, and Governance (ESG) metrics have become central to the decision-making processes of the world\'s largest pension funds and asset managers. Recent data suggests that companies with robust sustainability practices are more resilient to market volatility and regulatory changes. This shift is driving innovation in green bonds and social impact investments. While critics point to the challenges of standardizing ESG reporting, the momentum towards a more responsible financial system seems irreversible, with trillions of dollars in capital now aligned with climate transition goals.',
    imageUrl: 'https://picsum.photos/seed/finance/800/500',
    imageHint: 'finance economy',
    publishedAt: '2024-05-12',
    author: 'Marcus Thorne'
  },
  {
    id: '3',
    title: 'Trade Routes Evolve Amid Geopolitical Transitions',
    category: 'World',
    snippet: 'New maritime corridors and rail networks are being established to bypass traditional bottlenecks in global shipping.',
    content: 'The map of global trade is being redrawn. From the Arctic routes opening up due to melting ice to massive rail projects connecting Central Asia to Europe, the logistics of moving goods is undergoing a radical shift. These new corridors offer alternatives to the Suez and Panama canals, which have faced increasing challenges from climate-induced water levels and regional instability. Governments are racing to secure their positions in these emerging trade hubs, investing in deep-water ports and automated logistics centers. The outcome of this race will likely define the economic balance of power for the remainder of the century.',
    imageUrl: 'https://picsum.photos/seed/world/800/500',
    imageHint: 'world travel',
    publishedAt: '2024-05-10',
    author: 'Elena Rodriguez'
  },
  {
    id: '4',
    title: 'The AI Renaissance in Modern Art',
    category: 'Culture',
    snippet: 'How generative algorithms are collaborating with human artists to create entirely new forms of visual expression.',
    content: 'Generative AI is causing a stir in the art world, but perhaps not in the way many expected. Rather than replacing human artists, many creators are using AI as a new kind of paintbrush—one that can explore thousands of variations on a theme in seconds. Galleries in New York, London, and Tokyo are beginning to showcase collaborative works that blend traditional techniques with machine-learned patterns. This "AI Renaissance" is forcing a re-evaluation of concepts like authorship and creativity. While the legal frameworks for copyright are still catching up, the artistic results are undeniably pushing boundaries and sparking intense dialogue about the nature of the human spirit in a digital age.',
    imageUrl: 'https://picsum.photos/seed/culture/800/500',
    imageHint: 'culture art',
    publishedAt: '2024-05-08',
    author: 'Liam Tanaka'
  },
  {
    id: '5',
    title: 'Global Economic Outlook: Navigating Volatility',
    category: 'Business',
    snippet: 'Leading economists discuss the strategies needed for businesses to thrive in an era of persistent inflation and supply chain shifts.',
    content: 'Resilience has become the watchword for global business in 2024. As central banks navigate the delicate balance of controlling inflation without triggering recessions, corporate leaders are restructuring their supply chains to be more localized and flexible. The transition from "just-in-time" to "just-in-case" logistics continues to impact profit margins, but provides a necessary buffer against global shocks. Emerging markets in Southeast Asia and South America are benefiting from this diversification, as manufacturing centers move closer to consumer bases. The next phase of global growth will likely be characterized by smaller, more efficient, and highly digitalized regional networks.',
    imageUrl: 'https://picsum.photos/seed/business/800/500',
    imageHint: 'global business',
    publishedAt: '2024-05-05',
    author: 'Anita Desai'
  }
];
