import Image from "next/image";
import Link from "next/link";
import s from "./new-year-towels.module.css";

const towels = [
  {
    href: "/catalog/novogodnyaya",
    image: "/img/novogodnyaya-vafelnye.webp",
    label: "Вафельные полотенца",
  },
  {
    href: "/catalog/novogodnyaya-polotence-mahrovoe",
    image: "/img/novogodnyaya-mahrovye.webp",
    label: "Махровые полотенца",
  },
];

export function NewYearTowels() {
  return (
    <section id="novogodnyaya" className={s.section} aria-labelledby="new-year-title" data-screen>
      <h2 id="new-year-title" className={s.title}>Новогодняя коллекция</h2>
      <div className={s.photos}>
        {towels.map(({ href, image, label }) => (
          <Link key={href} href={href} className={s.link}>
            <Image src={image} alt="" width={1200} height={1600} sizes="(max-width: 860px) 48vw, 390px" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
