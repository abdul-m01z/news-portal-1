import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a demo message to The Daily Chronicle editorial team."
};

export default function ContactPage() {
  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="Get in touch" title="Contact the newsroom" description="Have feedback or a story suggestion? Send us a message using this demo form." />
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4 text-slate-600">
          <h2 className="font-serif text-2xl font-bold text-slate-950">We would like to hear from you.</h2>
          <p>This form demonstrates controlled inputs and client-side validation. It does not send information to a server.</p>
          <p className="text-sm">The Daily Chronicle<br />CS4032 Web Programming Project</p>
        </div>
        <ContactForm />
      </div>
    </Container>
  );
}