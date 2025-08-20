import { Header } from '@/components/header';
import { MemeCard } from '@/components/meme-card';
import { memes } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const trendingMemes = [...memes].sort((a, b) => b.likes - a.likes).slice(0, 5);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            {memes.map((meme) => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
          <aside className="space-y-8 lg:sticky lg:top-24">
            <Card>
              <CardHeader>
                <CardTitle>🔥 Trending Memes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {trendingMemes.map((meme) => (
                  <Link href="#" key={meme.id} className="flex items-center gap-4 group">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      <Image
                        src={meme.image}
                        alt={meme.caption}
                        width={64}
                        height={64}
                        className="object-cover w-full h-full"
                        data-ai-hint={meme.aiHint}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">{meme.caption}</p>
                      <p className="text-xs text-muted-foreground">{meme.likes.toLocaleString()} reactions</p>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
