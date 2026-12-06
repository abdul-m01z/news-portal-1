import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="Join us" title="Create an account" description="Registered readers can bookmark articles." />
      <AuthForm mode="register" />
    </Container>
  );
}
