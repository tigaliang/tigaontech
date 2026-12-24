import Image from 'next/image'
import emivue from 'public/projects/emivue-preview.jpg'
import editEar from 'public/projects/editear-preview.webp'
import animG from 'public/projects/animg-preview.png'
import xiamiCal from 'public/projects/xiami-mac.png'
import styles from './projects.module.css'

const projectImageSizes = '(min-width: 35rem) 276px, calc(100vw - 3rem)'

export const metadata = {
  title: 'Projects',
  description: 'Apps by Tiga Liang for audio editing, math animation, communication, and calendars.',
}

const projects = [
  {
    id: 'emivue',
    name: 'Emivue',
    platform: 'iPhone · Coming soon',
    description: 'Understand messages, find the right words, and reflect on relationships with on-device AI.',
    image: { src: emivue, alt: '“Make sense of what matters” beside two overlapping Emivue screens' },
  },
  {
    id: 'editear',
    name: 'EditEar',
    platform: 'Web · Audio review',
    description: 'Compare two audio edits and review what changed with timestamps and audio evidence.',
    href: 'https://editear.com',
    image: { src: editEar, alt: 'Two audio versions and their waveforms in EditEar’s review workspace' },
  },
  {
    id: 'animg',
    name: 'AnimG',
    platform: 'Web · Math & science',
    description: 'Turn a plain-language prompt into a Manim animation and edit the scene in your browser.',
    href: 'https://animg.app',
    image: { src: animG, alt: 'A Fourier series animation generated with AnimG' },
  },
  {
    id: 'xiamical',
    name: 'XiamiCal',
    platform: 'Mac, iPhone & iPad',
    description: 'See Gregorian and lunar dates, Chinese holidays, and make-up workdays at a glance.',
    href: 'https://apps.apple.com/app/id1633055190',
    image: { src: xiamiCal, alt: 'XiamiCal’s macOS calendar showing lunar dates and holidays' },
  },
]

export default function ProjectsPage() {
  return (
    <section aria-labelledby="projects-heading">
      <h1 id="projects-heading" className="sr-only">Projects</h1>
      <ul className={styles.grid} role="list">
        {projects.map(({ id, name, platform, description, href, image }) => (
          <li key={id} className={styles.card}>
            <article>
              <div className={styles.preview} data-project={id}>
                <Image src={image.src} alt={image.alt} sizes={projectImageSizes} />
              </div>
              <h2 className="mt-4 text-lg font-semibold tracking-tight">
                {href ? (
                  <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                ) : name}
              </h2>
              <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">{platform}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {description}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
