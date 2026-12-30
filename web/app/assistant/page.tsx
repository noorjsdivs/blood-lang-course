import type { Metadata } from "next";
import { Assistant } from "../../components/assistant";
import { PageTitle } from "../../components/page-title";

export const metadata: Metadata = { title: "Assistant" };

export default function Page() {
  return (
    <>
      <PageTitle title="Assistant">An AI assistant can ask you to send money. Nothing moves until you approve it.</PageTitle>
      <Assistant />
    </>
  );
}
