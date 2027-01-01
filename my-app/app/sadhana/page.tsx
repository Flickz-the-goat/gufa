import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PracticePoster from "@/components/sadhana/PracticePoster";
import { additionalPractices, primaryPractices, practiceHref } from "@/lists/sadhana/catalog";
import styles from "./SadhanaPage.module.css";

export default function SadhanaPage() {
  return (
    <section
      className={`@container mx-auto flex w-full max-w-lg flex-col gap-6 px-3 py-4 ${styles.page}`}
    >
      <header className={styles.header}>
        <h1 className={styles.heading}>SADHANA</h1>
      </header>

      {/* Primary practices — a pair of theme-aware printed posters. */}
      <section
        aria-label="Primary sadhanas"
        className="grid grid-cols-2 gap-2.5"
      >
        {primaryPractices.map((item, index) => (
          <PracticePoster
            key={item.id}
            name={item.listName ?? item.name}
            href={practiceHref(item.id)}
            index={index}
          />
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className={styles.listHeading}>More Sadhanas</h2>

        <div className={styles.list}>
          {additionalPractices.map((item) => (
            <Link
              key={item.id}
              href={practiceHref(item.id)}
              className={styles.listLink}
            >
              <span>{item.listName ?? item.name}</span>
              <ArrowRight size={21} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
