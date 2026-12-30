import type { Metadata } from "next";
import { Accounts } from "../../components/accounts";
import { PageTitle } from "../../components/page-title";

export const metadata: Metadata = { title: "Accounts" };

export default function Page() {
  return (
    <>
      <PageTitle title="Accounts">Everyone who has a wallet here. Choose a name to open that wallet.</PageTitle>
      <Accounts />
    </>
  );
}
