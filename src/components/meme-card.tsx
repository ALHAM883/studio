"use client";

import type { Meme } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardHeader, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { MessageCircle, Share2, Smile, Laugh, ThumbsUp } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

type MemeCardProps = {
  meme: Meme;
};

export function MemeCard({ meme }: MemeCardProps) {
  const { toast } = useToast();

  const handleShare = () => {
    // In a real app, this URL would point to a dedicated page for the meme.
    const memeUrl = `${window.location.origin}/`;
    navigator.clipboard.writeText(memeUrl);
    toast({
      title: 'Link Copied!',
      description: 'Meme URL has been copied to your clipboard.',
    });
  };
  
  const reactions = [
    { icon: <Smile className="w-6 h-6 text-yellow-500 fill-yellow-500/20" />, name: 'Smile' },
    { icon: <Laugh className="w-6 h-6 text-green-500 fill-green-500/20" />, name: 'Laugh' },
    { icon: <ThumbsUp className="w-6 h-6 text-blue-500 fill-blue-500/20" />, name: 'Thumbs Up' },
  ];

  return (
    <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center gap-3 p-4">
        <Avatar>
          <AvatarImage src={meme.user.avatar} alt={meme.user.name} />
          <AvatarFallback>{meme.user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <p className="font-semibold">{meme.user.name}</p>
      </CardHeader>
      <CardContent className="p-0">
        <p className="px-4 pb-3 text-sm text-foreground/90">{meme.caption}</p>
        <div className="relative w-full" style={{ aspectRatio: '4 / 3' }}>
          <Image 
            src={meme.image} 
            alt={meme.caption} 
            fill 
            className="object-contain bg-muted/50" 
            data-ai-hint={meme.aiHint}
          />
        </div>
      </CardContent>
      <CardFooter className="p-1 border-t">
        <div className="flex justify-around w-full">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary">
                  <Smile className="mr-2 h-5 w-5" />
                  React
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-1">
                <div className="flex gap-1">
                  {reactions.map(reaction => (
                    <Button key={reaction.name} variant="ghost" size="icon" className="rounded-full hover:bg-accent/20 transition-colors">
                      {reaction.icon}
                    </Button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary">
            <MessageCircle className="mr-2 h-5 w-5" />
            Comment
          </Button>
          <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary" onClick={handleShare}>
            <Share2 className="mr-2 h-5 w-5" />
            Share
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
