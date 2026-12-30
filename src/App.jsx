import { Fragment, useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, BrainCircuit, Database, FileCog, FileText, GitBranch, Github, Globe2, Image, LockKeyhole, Mail, Menu, Network, Search, Server, ShieldCheck, UserRound, X } from 'lucide-react'
import { portfolio, stack } from './portfolioData'
import { architectures } from './architectures'

const icons = { user: UserRound, auth: LockKeyhole, server: Server, database: Database, network: Network, git: GitBranch, chart: FileCog, document: FileText, search: Search, vision: Image, ai: BrainCircuit, shield: ShieldCheck }
const githubUrl = 'https://github.com/hisg123'

function Heading({ index, title, lead }) {
  return <div className="heading"><span>{index}</span><div><h2>{title}</h2>{lead && <p>{lead}</p>}</div></div>
}

function Project({ item, number, language, labels }) {
  const { title, subtitle, period, role, tags, summary, challenge, actions, result, diagram } = item
  const [diagramOpen, setDiagramOpen] = useState(false)
  const diagramLabels = language === 'ko'
    ? { preview: '아키텍처 보기', close: '아키텍처 닫기', architecture: '시스템 아키텍처' }
    : { preview: 'View architecture', close: 'Close architecture', architecture: 'System architecture' }
  const architecture = architectures[language][diagram]
  const diagramId = `project-diagram-${number}`

  return (
    <article className="project">
      <span className="project-number">{String(number).padStart(2, '0')}</span>
      <div>
        <div className="project-top"><div><p>{subtitle}</p><h3>{title}</h3></div><time>{period}</time></div>
        <p className="project-role"><strong>{labels.role}</strong>{role}</p>
        <p className="description">{summary}</p>
        <ul className="tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <dl className="case">
          <div><dt>{labels.challenge}</dt><dd>{challenge}</dd></div>
          <div><dt>{labels.actions}</dt><dd><ul className="work-list">{actions.map((entry) => <li key={entry}>{entry}</li>)}</ul></dd></div>
        </dl>
        <p className="outcome"><strong>{labels.result}</strong>{result}</p>
        <button className="diagram-toggle" onClick={() => setDiagramOpen((open) => !open)} aria-expanded={diagramOpen} aria-controls={diagramId}>
          {diagramOpen ? diagramLabels.close : diagramLabels.preview}
        </button>
        <div id={diagramId} className="diagram" hidden={!diagramOpen}>
          <div className="diagram-head"><span>{diagramLabels.architecture}</span><strong>{title}</strong></div>
          <p className="diagram-note">{architecture.note}</p>
          <div className="diagram-domains">
            {architecture.domains.map(([domain, nodes], index) => (
              <Fragment key={domain}>
                <section className="diagram-domain">
                  <h4>{domain}</h4>
                  <div className="domain-nodes">
                    {nodes.map(([name, detail, icon]) => {
                      const Icon = icons[icon]
                      return <div className="diagram-node" key={name}><span className="node-icon"><Icon size={24} aria-hidden="true"/></span><div><strong>{name}</strong><small>{detail}</small></div></div>
                    })}
                  </div>
                </section>
                {index < architecture.domains.length - 1 && <div className="domain-connector" aria-hidden="true"><ArrowRight size={20}/></div>}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function initialLanguage() {
  try {
    return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'ko'
  } catch (error) {
    console.warn('Unable to read language preference:', error)
    return 'ko'
  }
}

export default function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const [menuOpen, setMenuOpen] = useState(false)
  const content = portfolio[language]
  const korean = language === 'ko'

  useEffect(() => {
    try {
      localStorage.setItem('portfolio-language', language)
    } catch (error) {
      console.warn('Unable to save language preference:', error)
    }
    document.documentElement.lang = language
    document.title = korean ? '홍인기 | Backend Engineer' : 'Hong Inki | Backend Engineer'
    document.querySelector('meta[name="description"]').setAttribute('content', content.intro)
  }, [language, korean, content.intro])

  function chooseLanguage(code) {
    setLanguage(code)
    setMenuOpen(false)
  }

  return (
    <div className="shell">
      <a className="skip-link" href="#main">{korean ? '본문으로 건너뛰기' : 'Skip to content'}</a>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label={korean ? '홍인기, 맨 위로' : 'Hong Inki, back to top'}>HI<span>.</span></a>
        <button className="menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? (korean ? '메뉴 닫기' : 'Close navigation') : (korean ? '메뉴 열기' : 'Open navigation')} aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'open' : ''} aria-label={korean ? '주 메뉴' : 'Main navigation'}>
          {Object.entries(content.navigation).map(([key, label]) => <a href={`#${key}`} key={key} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <div className="language" role="group" aria-label={korean ? '언어 선택' : 'Language'}>
            <Globe2 size={15} aria-hidden="true"/>
            {['ko', 'en'].map((code) => <button key={code} className={language === code ? 'active' : ''} onClick={() => chooseLanguage(code)} aria-pressed={language === code} aria-label={code === 'ko' ? '한국어' : 'English'} lang={code}>{code.toUpperCase()}</button>)}
          </div>
        </nav>
      </header>
      <main id="main" tabIndex="-1">
        <section className="hero" id="top">
          <div>
            <p className="eyebrow">{content.eyebrow}</p>
            <h1>Hong<br/><em>Inki.</em></h1>
            <p className="role">{content.role}</p>
            <p className="intro">{content.intro}</p>
            <div className="hero-links">
              <a className="discover" href="#projects">{content.navigation.projects}<ArrowDown size={18} aria-hidden="true"/></a>
              <a className="discover" href={githubUrl} target="_blank" rel="noreferrer">GitHub<Github size={16} aria-hidden="true"/></a>
              <a className="discover" href="#contact">{content.navigation.contact}<Mail size={16} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="portrait-wrap"><i aria-hidden="true"/><img className="portrait" src={`${import.meta.env.BASE_URL}profile-photo.jpg`} width="896" height="1199" alt={korean ? '홍인기 프로필 사진' : 'Portrait of Hong Inki'}/><p className="availability"><b aria-hidden="true"/>{content.availability}</p></div>
        </section>
        <section className="highlights" aria-label={content.highlightsTitle}>
          <ul>{content.highlights.map(([value, label]) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}</ul>
        </section>
        <section className="profile" id="profile">
          <div><Heading index="01" title={content.profileTitle}/><p className="profile-text">{content.profileText}</p></div>
          <dl className="facts">{content.facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <section className="projects" id="projects">
          <Heading index="02" title={content.projectsTitle} lead={content.projectsLead}/>
          <div className="project-list">{content.projects.map((item, index) => <Project key={item.diagram} item={item} number={index + 1} language={language} labels={content.projectLabels}/>)}</div>
        </section>
        <section className="experience" id="experience">
          <Heading index="03" title={content.experienceTitle}/>
          <div className="company"><h3>{content.company}</h3><p>{content.position}</p><time>{content.employment}</time></div>
          <ol className="timeline">{content.timeline.map(([year, text]) => <li key={year}><time>{year}</time><p>{text}</p></li>)}</ol>
        </section>
        <section className="competencies" id="expertise">
          <Heading index="04" title={content.competenciesTitle}/>
          <div className="competency-grid">{content.competencies.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>
        <section className="stack">
          <Heading index="05" title={content.stackTitle}/>
          <div>{stack.map(([title, items]) => <article key={title}><h3>{title}</h3><ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
        <section className="details">
          <div><Heading index="06" title={content.credentialsTitle}/><dl className="credentials">{content.credentials.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl></div>
          <div><Heading index="07" title={content.workTitle}/><ul className="plain-list">{content.work.map((entry) => <li key={entry}>{entry}</li>)}</ul></div>
        </section>
      </main>
      <footer id="contact">
        <p className="footer-label">LET&apos;S BUILD WHAT LASTS.</p>
        <p className="closing">{content.closing}</p>
        <div className="contact">
          <span>{content.contactLabel}</span>
          <a href="mailto:hisg1201@naver.com"><Mail size={17} aria-hidden="true"/>hisg1201@naver.com</a>
          <a href="tel:01056572300">010-5657-2300</a>
          <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true"/>github.com/hisg123</a>
        </div>
        <small>© {new Date().getFullYear()} Hong Inki</small>
      </footer>
    </div>
  )
}
