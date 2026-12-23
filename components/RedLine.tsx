import Image from 'next/image';
import styles from './RedLine.module.css';

const steps = [
  ['Add medicines to your list', 'You see the total and what you save on MRP.'],
  ['Send the list on WhatsApp', 'Attach a photo of the prescription if any item has a red line.'],
  ['Collect it at the counter', 'Our pharmacist checks the prescription and packs your order.'],
];

export function RedLine() {
  return (
    <section id="prescriptions" className={styles.section} aria-labelledby="red-line">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.lead}>
          <h2 id="red-line">A red line means you need a prescription</h2>
          <p>It’s the same line printed on the pack. We mark it on every photo, so you know before you come.</p>
          <Image src="/packs/azithromycin-500-mg.webp" alt="Azithromycin box with a red line down its left edge" width={800} height={800} sizes="(max-width: 900px) 90vw, 480px" />
        </div>
        <ol className={styles.steps}>
          {steps.map(([title, text], i) => (
            <li key={title}><span aria-hidden="true">{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
