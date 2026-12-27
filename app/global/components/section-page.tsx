import type { ReactNode } from "react";
import SiteNav from "@/app/global/components/site-nav";
import styles from "@/app/global/styles/section-page.module.css";

type SectionPageProps = {
  title: string;
  variant?: "default" | "contact" | "live" | "music";
  children?: ReactNode;
};

export default function SectionPage({
  children,
  title,
  variant = "default",
}: SectionPageProps) {
  return (
    <main
      className={`section-page ${
        variant === "default" ? "" : `section-page--${variant}`
      }`}
    >
      <div className="section-page__bg section-page__bg--paper" aria-hidden="true" />
      {variant === "music" && <div className={styles.goldFrame} aria-hidden="true" />}

      <header className="site-masthead section-page__header">
        <SiteNav />
      </header>

      <section className="section-page__content">
        <h1 className="sr-only">{title}</h1>
        {children}
      </section>
    </main>
  );
}
