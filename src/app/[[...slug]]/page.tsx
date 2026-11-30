import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allRoutes, css, getPage } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () => allRoutes().map((r) => ({ slug: r ? r.split("/") : [] }));

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPage((await params).slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function Page({ params }: Props) {
  const p = getPage((await params).slug);
  if (!p) notFound();
  // The original theme styles key off body id/class; set them before the content parses.
  const bodyAttrs = `document.body.id=${JSON.stringify(p.bodyId)};document.body.className=${JSON.stringify(p.bodyClass)};`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bodyAttrs }} />
      {p.fonts.map((h) => <link key={h} rel="stylesheet" href={h} precedence="default" />)}
      {p.styles.map((h) => <style key={h} dangerouslySetInnerHTML={{ __html: css(h) }} />)}
      <div dangerouslySetInnerHTML={{ __html: p.inlineStyle + p.html }} />
    </>
  );
}
