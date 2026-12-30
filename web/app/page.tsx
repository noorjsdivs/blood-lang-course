import { Dashboard } from "../components/dashboard";

/** `/?account=3` opens that wallet. Without it, the first one. */
export default async function Page({ searchParams }: { searchParams: Promise<{ account?: string | string[] }> }) {
  const { account } = await searchParams;
  const id = Number(account);
  return <Dashboard key={id || 0} startWith={id || null} />;
}
