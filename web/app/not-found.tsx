import Link from "next/link";
import { PageTitle } from "../components/page-title";

export default function NotFound() {
  return (
    <main>
      <PageTitle title="Page not found">There is nothing at this address.</PageTitle>
      <Link href="/" className="inline-flex min-h-12 items-center rounded-xl bg-action px-6 font-semibold text-on-action">
        Go to the wallet
      </Link>
    </main>
  );
}
