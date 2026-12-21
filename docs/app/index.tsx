import React from 'react'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import Heading from '@theme/Heading'
import styles from './index.module.css'

type Section = {
  title: string
  description: string
  to: string
}

const sections: Section[] = [
  {
    title: 'Setup',
    description: 'Local development environment and required software.',
    to: '/setup',
  },
  {
    title: 'WordPress',
    description: 'Creating sites, plugins and themes; WP-CLI and config.',
    to: '/wordpress/create',
  },
  {
    title: 'Modules',
    description: 'Shared modules: Framework, Fields, Blocks, Template System and more.',
    to: '/modules/framework',
  },
  {
    title: 'Plugins',
    description: 'Tangible Blocks and Loops & Logic, free and Pro.',
    to: '/plugins/blocks',
  },
  {
    title: 'Server',
    description: 'Docker, Nginx, HTTPS, shell and SSH.',
    to: '/server',
  },
  {
    title: 'Guides',
    description: 'Plugin upgrades, branching, and deploying to Cloudflare or GitHub Pages.',
    to: '/guides/plugin-upgrade',
  },
]

function Hero() {
  const { siteConfig } = useDocusaurusContext()
  return (
    <header className={`hero hero--primary ${styles.hero}`}>
      <div className='container'>
        <Heading as='h1' className='hero__title'>
          {siteConfig.title}
        </Heading>
        <p className='hero__subtitle'>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className='button button--secondary button--lg' to='/setup'>
            Get started
          </Link>
        </div>
      </div>
    </header>
  )
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout description={siteConfig.tagline}>
      <Hero />
      <main className={`container margin-bottom--xl ${styles.main}`}>
        <ul className={styles.grid}>
          {sections.map(({ title, description, to }) => (
            <li key={to}>
              <Link className='card padding--lg' to={to}>
                <Heading as='h2' className={styles.cardTitle}>
                  {title}
                </Heading>
                <p className='margin-bottom--none'>{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  )
}
