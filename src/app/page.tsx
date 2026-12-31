import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { photos } from '@/data/photography';
import { campaigns } from '@/data/campaigns';
import { EditorialImage } from '@/components/image';

export default function Home() {
  const previews = [
    { src: campaigns[0].image, alt: campaigns[0].alt, href: `/campaigns/${campaigns[0].slug}`, label: campaigns[0].title },
    { src: photos[8].src, alt: photos[8].alt, href: '/photography', label: 'Posed Shots' },
    { src: campaigns[1].image, alt: campaigns[1].alt, href: `/campaigns/${campaigns[1].slug}`, label: campaigns[1].title },
    { src: photos[0].src, alt: photos[0].alt, href: '/photography', label: 'Sports Photography' },
  ];
  return <>
    <section className="intro">
      <div className="intro-copy">
        <h1>Hi! I'm <span style={{color: '#E8B4C2'}}>Hannah</span></h1>
        <p>I'm a <strong>designer &amp; photographer</strong> passionate in experiential marketing, story-telling, and bridging the gap between business objectives and consumer aesthetics.</p>
      </div>
      <Image src="/images/hannah-hg-logo.png" alt="HG heart lock logo" width={666} height={666} className="camera-sketch hero-logo" priority />
    </section>
    <nav className="project-reel" aria-label="Explore selected projects">
      {previews.map((p, i) => <Link className="reel-item group" href={p.href} key={p.label}>
        <EditorialImage src={p.src} alt={p.alt} priority={i === 0} sizes="(max-width: 600px) 76vw, 30vw" />
        <span>{p.label} <ArrowUpRight size={16} /></span>
      </Link>)}
    </nav>
    <section id="works" className="featured-works">
      <h2>Featured Works</h2>
      <div className="featured-list">
        {[...campaigns.map(c => ({title:c.title, description:c.overview, image:c.image, alt:c.alt, href:`/campaigns/${c.slug}`, type:'CAMPAIGN'})), {title:'Through my lens', description:'Softball action, team moments, and portraits that celebrate milestones.', image:photos[0].src, alt:photos[0].alt, href:'/photography', type:'PHOTOGRAPHY'}].map((work,i) => <article className="featured-entry" key={work.href}>
          <Link href={work.href} className="work-card group">
            <div className="work-card-copy">
              <span className="work-index">{String(i+1).padStart(2,'0')} / {work.type}</span>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
              <span className="work-project-link">View {work.type === 'PHOTOGRAPHY' ? 'Gallery' : 'Project'} <ArrowUpRight size={22}/></span>
            </div>
            <EditorialImage src={work.image} alt={work.alt} sizes="(max-width: 700px) 85vw, 50vw"/>
          </Link>
        </article>)}
      </div>
    </section>
  </>;
}
