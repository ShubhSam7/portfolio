import { Portfolio } from "@/components/Portfolio";
import { getContributions } from "@/lib/github";

export default async function Home() {
  // Fetched on the server and cached for a day (see lib/github.ts).
  const contributions = await getContributions();
  return <Portfolio contributions={contributions} />;
}
