"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { handleGenerateCaptionAction, handleGeneratePoliticalCaptionAction } from '@/app/actions';
import { Loader2, UploadCloud, Wand2, Mic } from 'lucide-react';
import Image from 'next/image';

export function MemeCreator() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [trendingTopic, setTrendingTopic] = useState('');
  const [caption, setCaption] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingType, setLoadingType] = useState<'general' | 'political' | null>(null);
  const { toast } = useToast();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: "destructive",
          title: "Image too large",
          description: "Please upload an image smaller than 4MB.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setImageData(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onGenerateCaption = async () => {
    if (!imageData || !trendingTopic) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please upload an image and provide a trending topic.",
      });
      return;
    }
    setIsLoading(true);
    setLoadingType('general');
    const result = await handleGenerateCaptionAction({ imageDataUri: imageData, trendingTopic });
    
    if (result.error) {
      toast({ variant: "destructive", title: "AI Error", description: result.error });
    } else if (result.caption) {
      setCaption(result.caption);
      toast({ title: "Caption Generated!", description: "The AI has worked its magic." });
    }
    setIsLoading(false);
    setLoadingType(null);
  };
  
  const onGeneratePoliticalCaption = async () => {
    if (!imageData || !trendingTopic) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please upload an image and provide a trending topic.",
      });
      return;
    }
    setIsLoading(true);
    setLoadingType('political');
    const result = await handleGeneratePoliticalCaptionAction({ imageDataUri: imageData, trendingTopic });
    
    if (result.error) {
      toast({ variant: "destructive", title: "AI Error", description: result.error });
    } else if (result.caption) {
      setCaption(result.caption);
      toast({ title: "Political Caption Generated!", description: "The AI has worked its magic." });
    }
    setIsLoading(false);
    setLoadingType(null);
  };

  const handlePost = () => {
    toast({
      title: "Meme Posted!",
      description: "Your new meme is now live on ZEN G WORLD.",
    });
    setImagePreview(null);
    setImageData(null);
    setTrendingTopic('');
    setCaption('');
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Create a New Meme</CardTitle>
        <CardDescription>Upload an image and use our AI to generate a witty caption.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <label htmlFor="meme-image" className="w-full aspect-video border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary hover:bg-accent/10 transition-colors">
            {imagePreview ? (
              <div className="relative w-full h-full">
                <Image src={imagePreview} alt="Meme preview" fill className="object-contain rounded-md" />
              </div>
            ) : (
              <div className="p-8">
                <UploadCloud className="w-12 h-12 text-muted-foreground mx-auto" />
                <p className="mt-2 font-semibold">Click to upload image</p>
                <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 4MB</p>
              </div>
            )}
          </label>
          <Input id="meme-image" type="file" accept="image/png, image/jpeg, image/gif" onChange={handleImageChange} className="sr-only" />
        </div>
        <div className="space-y-4 flex flex-col">
          <div>
            <Label htmlFor="topic">Trending Topic</Label>
            <Input id="topic" placeholder="e.g., New JavaScript Framework, Election Debates" value={trendingTopic} onChange={(e) => setTrendingTopic(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Button onClick={onGenerateCaption} disabled={isLoading || !imagePreview || !trendingTopic} className="w-full bg-accent hover:bg-accent/90">
              {isLoading && loadingType === 'general' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              Generate Caption with AI
            </Button>
            <Button onClick={onGeneratePoliticalCaption} disabled={isLoading || !imagePreview || !trendingTopic} className="w-full">
              {isLoading && loadingType === 'political' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Mic className="mr-2 h-4 w-4" />}
              Generate Political Caption
            </Button>
          </div>
          <div className="flex-grow flex flex-col">
            <Label htmlFor="caption">Caption</Label>
            <Textarea id="caption" placeholder="Your generated or custom caption..." value={caption} onChange={(e) => setCaption(e.target.value)} rows={4} className="flex-grow resize-none" />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handlePost} disabled={!imagePreview || !caption} className="ml-auto">Post Meme</Button>
      </CardFooter>
    </Card>
  );
}
