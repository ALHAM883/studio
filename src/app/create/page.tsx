import { MemeCreator } from '@/components/meme-creator';
import { Header } from '@/components/header';

export default function CreatePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 w-full flex items-center justify-center p-4 md:p-6 lg:p-8">
        <div className="w-full max-w-4xl">
          <MemeCreator />
        </div>
      </main>
    </div>
  );
}
