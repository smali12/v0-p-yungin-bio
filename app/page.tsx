import { Nav } from '@/components/nav';
import { Hero } from '@/components/hero';
import { LatestRelease } from '@/components/latest-release';
import { Bio } from '@/components/bio';
import { Discography } from '@/components/discography';
import { Visuals } from '@/components/visuals';
import { Connect } from '@/components/connect';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <LatestRelease />
      <Bio />
      <Discography />
      <Visuals />
      <Connect />
      <Footer />
    </main>
  );
}
