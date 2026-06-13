import Header from "./components/Header";
import Newsletter from "./components/Newsletter";
import Fx from "./components/Fx";
import Preloader from "./components/Preloader";

const MARQUEE = [
  "Multilíngue",
  "Zero Waste School",
  "STEAM",
  "Educação socioemocional",
  "PBL",
  "Afeto e propósito",
  "Certificações internacionais",
];

const PILLARS = [
  {
    title: "Excelência Acadêmica",
    text: "Jornada de aprendizagem sólida, criativa e significativa, com intencionalidade, acompanhamento individualizado e material didático autoral e personalizado.",
    icon: "🎓",
  },
  {
    title: "Multilinguismo",
    text: "Currículo multilíngue (português, inglês e espanhol), certificações internacionais e experiências reais de intercâmbio e imersão para formar estudantes que se comunicam com empatia, fluência e conexão com o mundo.",
    icon: "🌎",
  },
  {
    title: "Sustentabilidade na prática",
    text: "Somos uma Zero Waste School e referência em sustentabilidade, com ações concretas no dia a dia e projetos que despertam a consciência ecológica desde a primeira infância.",
    icon: "🌱",
  },
  {
    title: "Atenção às emoções",
    text: "Programa estruturado de educação socioemocional, com acompanhamento especializado pelos psicólogos da área de saúde e bem estar. Práticas diárias de autocuidado, boa convivência e meditação.",
    icon: "💛",
  },
  {
    title: "Práticas inovadoras",
    text: "Projetos interdisciplinares e com resolução de problemas reais, abordagem STEAM, PBL, tecnologia e metodologias que engajam e que unem teoria e prática.",
    icon: "💡",
  },
];

const LEVELS = [
  "Educação Infantil",
  "Ensino Fundamental I",
  "Ensino Fundamental II",
  "Ensino Médio",
];

const TESTIMONIALS = [
  {
    name: "Elizabeth Faria",
    role: "mãe do Miguel",
    text: "A escola tem uma postura de diálogo com as famílias, resolução de conflitos com cuidado, aprendizagem por vivências e professores de uma compaixão enorme.",
  },
  {
    name: "Priscila Willwohl",
    role: "mãe da Rafaela",
    text: "Os valores da escola enfatizam uma educação acolhedora e a preocupação com o meio ambiente desde os 2 anos e 8 meses da minha filha.",
  },
  {
    name: "Aline Bars Nakamura",
    role: "mãe do Pedro",
    text: "Ambiente acolhedor, abordagem construtivista e os benefícios da imersão bilíngue desde o K2, em 2018.",
  },
  {
    name: "Camila Brancalion Sarraff",
    role: "mãe do Gabriel",
    text: "Um ambiente acolhedor, inspirador e transformador. O foco no desenvolvimento emocional e os valores de sustentabilidade fazem toda a diferença para meus dois filhos, de 7 e 4 anos.",
  },
];

// Server-side character splitting for the staggered hero reveal
function Chars({ text, offset = 0 }) {
  let i = offset;
  const words = text.split(" ");
  return (
    <>
      {words.map((w, wi) => (
        <span key={wi}>
          <span className="word">
            {Array.from(w).map((c, ci) => (
              <span className="ch" style={{ "--i": i++ }} key={ci}>
                {c}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

function TCard({ t }) {
  return (
    <figure className="t-card">
      <blockquote>
        <p>“{t.text}”</p>
      </blockquote>
      <figcaption>
        <strong>{t.name}</strong>
        <span>{t.role}</span>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Preloader />
      <Fx />
      <Header />

      <main id="conteudo">
        {/* Hero */}
        <section className="hero" id="sobre">
          <div className="blob blob-1" aria-hidden="true" />
          <div className="blob blob-2" aria-hidden="true" />
          <div className="blob blob-3" aria-hidden="true" />
          <div className="container hero-inner">
            <h1 className="hero-title">
              <Chars text="Educação multilíngue com" offset={0} />{" "}
              <em>
                <Chars text="afeto" offset={22} />
              </em>{" "}
              <Chars text="e" offset={27} />{" "}
              <em>
                <Chars text="propósito." offset={28} />
              </em>
            </h1>
            <p className="hero-sub">
              Formando seres humanos completos, capazes de aprender, ensinar e
              conviver.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#metodologia">
                Saiba mais
              </a>
              <a
                className="btn btn-ghost"
                href="https://wa.me/5511976323828"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fale conosco
              </a>
            </div>
            <div className="hero-scroll-hint" aria-hidden="true">
              <span>scroll</span>
              <i />
            </div>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...MARQUEE, ...MARQUEE].map((w, i) => (
                <span key={i}>
                  {w} <i>✦</i>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="stats curtain" aria-label="Builders em números">
          <span className="bg-word" data-parallax="0.08" aria-hidden="true">
            Builders
          </span>
          <div className="container stats-grid">
            <div data-reveal>
              <strong>
                <span data-count="3">0</span>
              </strong>
              <span>idiomas no currículo</span>
            </div>
            <div data-reveal>
              <strong>
                <span data-count="4">0</span>
              </strong>
              <span>níveis de ensino</span>
            </div>
            <div data-reveal>
              <strong>
                <span data-count="5">0</span>
              </strong>
              <span>pilares da metodologia</span>
            </div>
            <div data-reveal>
              <strong>
                <span data-count="4.5">0</span>★
              </strong>
              <span>avaliação no Google</span>
            </div>
          </div>
        </section>

        {/* Metodologia — sticky panel deck */}
        <section className="section sec-method curtain" id="metodologia">
          <span className="bg-word" data-parallax="0.12" aria-hidden="true">
            método
          </span>
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="kicker">01 — Metodologia</p>
              <h2>Nossa metodologia</h2>
              <p className="section-sub">
                Um jeito de ensinar que prepara para a vida, além das provas.
              </p>
            </header>
            <div className="deck">
              {PILLARS.map((p, i) => (
                <article className="panel" style={{ "--i": i }} key={p.title}>
                  <span className="panel-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="panel-body">
                    <span className="panel-icon" aria-hidden="true">
                      {p.icon}
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Níveis de Ensino — pinned horizontal scroll */}
        <section className="hscroll curtain" id="ensino">
          <div className="hscroll-sticky">
            <span className="bg-word" aria-hidden="true">
              ensino
            </span>
            <div className="container">
              <header className="section-head on-dark" data-reveal>
                <p className="kicker">02 — Ensino</p>
                <h2>Níveis de Ensino</h2>
                <p className="section-sub">
                  Uma jornada completa, do início da vida escolar até o Ensino
                  Médio
                </p>
              </header>
            </div>
            <div className="hscroll-viewport">
              <div className="hscroll-track">
                <p className="hcard hcard-intro">
                  Cada fase da vida tem seu ritmo e suas necessidades. Na
                  Builders, cada etapa é cuidadosamente planejada para
                  equilibrar aprendizagem, bem-estar e desenvolvimento
                  integral.
                </p>
                {LEVELS.map((level, i) => (
                  <a className="hcard" href="#admissoes" key={level}>
                    <span className="hcard-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{level}</h3>
                    <span className="hcard-link">Saiba mais →</span>
                  </a>
                ))}
                <a className="hcard hcard-cta" href="#contato">
                  <h3>Agende uma visita</h3>
                  <span className="hcard-link">Fale conosco →</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Feedback — marquee rows */}
        <section className="section sec-feedback curtain" id="feedback">
          <span className="bg-word" data-parallax="0.1" aria-hidden="true">
            famílias
          </span>
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="kicker">03 — Feedback</p>
              <h2>Feedback</h2>
              <p className="section-sub">
                O que as famílias dizem sobre a Builders School
              </p>
              <p className="rating">
                <strong>4.5</strong> <span aria-hidden="true">★★★★½</span>{" "}
                Reviews google
              </p>
            </header>
          </div>
          <ul className="sr-only">
            {TESTIMONIALS.map((t) => (
              <li key={t.name}>
                {t.text} — {t.name}, {t.role}
              </li>
            ))}
          </ul>
          <div className="t-rows" aria-hidden="true">
            <div className="t-row">
              {[...Array(2)].flatMap((_, k) =>
                [TESTIMONIALS[0], TESTIMONIALS[1]].map((t, i) => (
                  <TCard t={t} key={`${k}-${i}`} />
                ))
              )}
            </div>
            <div className="t-row reverse">
              {[...Array(2)].flatMap((_, k) =>
                [TESTIMONIALS[2], TESTIMONIALS[3]].map((t, i) => (
                  <TCard t={t} key={`${k}-${i}`} />
                ))
              )}
            </div>
          </div>
        </section>

        {/* Vida na Builders */}
        <section className="section sec-vida curtain" id="vida">
          <span className="bg-word" data-parallax="0.14" aria-hidden="true">
            vida
          </span>
          <div className="container">
            <header className="section-head on-dark" data-reveal>
              <p className="kicker">04 — Vida na Builders</p>
              <h2>Vida na Builders</h2>
            </header>
            <p className="vida-statement" data-reveal>
              Aqui, aprender é <em>viver</em>.
            </p>
            <p className="section-intro on-dark" data-reveal>
              O aprendizado acontece em todos os ambientes da Builders. Nossos
              espaços inspiram e convidam para uma rotina agradável, servindo
              de instrumento para projetos pedagógicos, eventos significativos
              e vivências para toda a comunidade.
            </p>
          </div>
        </section>

        {/* Blog */}
        <section className="section sec-blog curtain" id="blog">
          <span className="bg-word" data-parallax="0.1" aria-hidden="true">
            blog
          </span>
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="kicker">05 — Blog Pedagógico</p>
              <h2>Blog Pedagógico</h2>
              <p className="section-sub">
                Conteúdo para quem acredita na educação
              </p>
            </header>
            <p className="section-intro" data-reveal>
              Conteúdo para quem acredita ou quer descobrir o poder da educação
              feita com amor e para uma vida sustentável. Educar o outro
              pressupõe auto educar-se. Reflexões, artigos e notícias sobre o
              que pensamos e como educamos.
            </p>
            <div className="posts">
              <article className="card post" data-reveal>
                <h3>Forming Readers and Writers: How and Why</h3>
                <p>By Litza Amorim — Curriculum Coordinator</p>
              </article>
              <article className="card post" data-reveal>
                <h3>Play: The most powerful way…</h3>
                <p>Blog Pedagógico</p>
              </article>
            </div>
            <Newsletter />
          </div>
        </section>

        {/* Admissões / Contato CTA */}
        <section className="section cta-band curtain" id="admissoes">
          <div className="container" id="contato">
            <h2 data-reveal>Agende uma visita</h2>
            <p data-reveal>Venha conhecer a Builders School de perto.</p>
            <a
              className="btn btn-dark"
              href="https://wa.me/5511976323828"
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale conosco
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer curtain">
        <div className="container">
          <p className="footer-giant" aria-hidden="true">
            Builders School
          </p>
        </div>
        <div className="container footer-grid">
          <div>
            <p className="logo footer-logo">
              Builders<span>School</span>
            </p>
          </div>
          <nav aria-label="A Escola">
            <h3>A Escola</h3>
            <ul>
              <li>
                <a href="#sobre">Sobre</a>
              </li>
              <li>
                <a href="#admissoes">Admissões</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Explorar">
            <h3>Explorar</h3>
            <ul>
              <li>
                <a href="#blog">Blog</a>
              </li>
              <li>
                <a href="#metodologia">Metodologias</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Atendimento">
            <h3>Atendimento</h3>
            <ul>
              <li>
                <a href="#contato">Contato</a>
              </li>
              <li>
                <a href="#contato">Agende uma visita</a>
              </li>
            </ul>
          </nav>
          <div>
            <h3>Redes sociais</h3>
            <ul className="social">
              <li>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
              </li>
              <li>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube</a>
              </li>
              <li>
                <a href="https://wa.me/5511976323828" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <a href="#">Politica de privacidade</a>
          <a href="#">Cookies</a>
          <span>Desenvolvido por Anfi consulting</span>
        </div>
      </footer>
    </>
  );
}
