import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BeltBar } from "@/components/BeltStrip";
import CraigUpdatePage from "@/components/craig/CraigUpdatePage";
import { getI18n, pageMetadata } from "@/lib/i18n";

/** Rebuilt hourly, so the Christmas gift leaves the page when it ends. */
export const revalidate = 3600;

type Props = { params: Promise<{ locale: string }> };

/** English only for now, so both addresses name the English page as canonical. */
export async function generateMetadata(): Promise<Metadata> {
  const meta = pageMetadata("en", "/craig-jones", {
    title: "The Craig Jones Update — Submission Saga",
    description: "Craig Jones is in Submission Saga. Meet him through the story, fight him for the B-Team badge and face him at the World Championships.",
  });
  return { ...meta, alternates: { canonical: "/craig-jones" } };
}

export default async function CraigJones({ params }: Props) {
  const { locale } = getI18n((await params).locale);
  return (
    <>
      <Header locale={locale} />
      <main><CraigUpdatePage /></main>
      <div aria-hidden="true" className="relative z-10 flex h-0 items-center justify-center"><BeltBar /></div>
      <Footer locale={locale} />
    </>
  );
}
