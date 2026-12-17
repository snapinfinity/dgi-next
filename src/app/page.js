import HomeClient from "./HomeClient";
import { getHeroSources } from "@/lib/hero";
import { getProcessImages } from "@/lib/home";

// Revalidated by the fetches themselves (60s), so a dashboard upload appears
// without a rebuild.
export default async function Home() {
  const [hero, processImages] = await Promise.all([
    getHeroSources(),
    getProcessImages(),
  ]);
  return <HomeClient hero={hero} processImages={processImages} />;
}
