import type { Metadata } from "next";
import { Activity } from "../../components/activity";
import { PageTitle } from "../../components/page-title";

export const metadata: Metadata = { title: "Activity" };

export default function Page() {
  return (
    <>
      <PageTitle title="Activity">Every transfer between all accounts, newest first. New ones appear by themselves.</PageTitle>
      <Activity />
    </>
  );
}
