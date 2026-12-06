import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const { callbackUrl } = await searchParams;
  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="Welcome back" title="Log in" description="Log in to bookmark articles." />
      <AuthForm mode="login" callbackUrl={callbackUrl} />
    </Container>
  );
}
