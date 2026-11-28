// app.jsx — Mentoria MAG · página inicial (v3, 27/11/2026)
// A home ficou "assim como está a bio" (mag.tenentegustavo.com.br/bio), só que
// desenhada para tela larga: o Professor de um lado, as seis fardas do outro,
// e um convite só — 7 dias grátis, sem cartão, só cadastro.
// Não é lido pelo navegador: `npm run build:home` monta a página pronta
// no index.html e gera o app.js (React de produção, sem Babel).
// Estilo: home.css. Prévia aprovada: mentoria-mag/docs/previas/home-computador.html

import React, { useEffect, useState } from "react";

const MAG = "https://mag.tenentegustavo.com.br";

// ── De onde veio a visita ──────────────────────────────────────────────────
// A plataforma grava a origem no primeiro toque (utils/attribution.ts).
const ORIGEM = "utm_source=site&utm_medium=home&utm_campaign=pagina_inicial";
const comOrigem = (href, conteudo) =>
`${href}${href.includes("?") ? "&" : "?"}${ORIGEM}&utm_content=${encodeURIComponent(conteudo)}`;
// Links que o Google segue (páginas das mentorias, simulados, cursos avulsos)
// ficam limpos no HTML; a marca de origem entra só quando a pessoa clica.
const marcar = (conteudo) => {
  const carimbar = (e) => {
    const a = e.currentTarget;
    const href = a.getAttribute("href");
    if (href && !href.includes("utm_source=")) a.setAttribute("href", comOrigem(href, conteudo));
  };
  return { onPointerDown: carimbar, onClick: carimbar };
};

// ── As seis fardas ─────────────────────────────────────────────────────────
// O clique leva direto ao cadastro grátis (regra de 27/11/2026: bio e home direto
// no cadastro). "pagina" é a página curta da mentoria, para quem quer ver antes.
const FARDAS = [
{ slug: "cfsd", capa: "/home/capa-soldados.webp", alt: "Mentoria Soldados", quero: "Quero ser Soldado", sub: "CFSd · Formação de Soldados", pagina: "Soldados" },
{ slug: "cfo", capa: "/home/capa-cfo.webp", alt: "Mentoria CFO", quero: "Quero ser Cadete (CFO)", sub: "CFO · Formação de Oficiais", pagina: "CFO" },
{ slug: "policia-penal", capa: "/home/capa-penal.webp", alt: "Mentoria Polícia Penal", quero: "Quero ser Policial Penal", sub: "Polícia Penal de Minas Gerais", pagina: "Polícia Penal", nova: true },
{ slug: "base3", base3: true, capa: "/home/base3-fundo.webp", alt: "Mentoria BASE 3", quero: "PM, Civil e Penal de uma vez", sub: "PMMG, PCMG e Polícia Penal", pagina: "BASE 3" },
{ slug: "cfs", capa: "/home/capa-sargentos.webp", alt: "Mentoria Sargentos", quero: "Sou PM e quero ser Sargento", sub: "CFS · Formação de Sargentos", pagina: "Sargentos" },
{ slug: "cho", capa: "/home/capa-cho.webp", alt: "Mentoria CHO", quero: "Sou Sargento e quero o oficialato", sub: "CHO · Habilitação de Oficiais", pagina: "CHO" }];

const FARDA_SLUGS = FARDAS.map((f) => f.slug);

// ── Topo ───────────────────────────────────────────────────────────────────
function Topo() {
  return (
    <header className="topo">
      <a className="marca" href="/"><img src="/home/logo-mag.webp" alt="" width="38" height="37" />Mentoria MAG</a>
      {/* Menu sempre visível (inclusive no celular): o Blog nunca fica escondido. */}
      <nav aria-label="Navegação principal">
        <a href="/blog">Blog</a>
        <a className="entrar" href={`${MAG}/auth`}>Já sou aluno</a>
      </nav>
    </header>);
}

// ── Primeira tela: o Professor de um lado, as fardas do outro ──────────────
function Farda({ f }) {
  return (
    <a className="farda" href={comOrigem(`${MAG}/?signup=1&curso=${f.slug}`, `${f.slug}-cadastro`)}>
      {f.nova && <span className="nova">Nova</span>}
      {f.base3 ?
      <span className="arte base3">
          <img src={f.capa} alt={f.alt} width="720" height="402" />
          <span className="txt"><small>MENTORIA MAG</small><b>BASE 3</b></span>
          <span className="brasoes" aria-hidden="true">
            <img src="/home/brasao-pmmg.webp" alt="" width="96" height="108" />
            <img src="/home/brasao-pcmg.webp" alt="" width="96" height="121" />
            <img src="/home/brasao-penal.webp" alt="" width="96" height="114" />
          </span>
        </span> :
      <span className="arte"><img src={f.capa} alt={f.alt} width="720" height="402" /></span>
      }
      <span className="legenda">
        <span><span className="quero">{f.quero}</span><span className="sub">{f.sub}</span></span>
        <span className="seta" aria-hidden="true">→</span>
      </span>
    </a>);
}

function Abre() {
  return (
    <section className="abre">
      <div className="capa">
        <img className="capa-foto" src="/foto-gustavo-retrato.webp" alt="Professor Tenente Gustavo, mentor da Mentoria MAG" width="720" height="1279" fetchpriority="high" />
        <div className="capa-texto">
          <h1 className="nome teko"><small className="lema">Estudar certo aprova</small> Professor Tenente <span>Gustavo</span></h1>
          <p className="credenciais">Especialista em neurociência cognitiva · Bacharel em Direito · Tenente da PMMG</p>
        </div>
      </div>

      <div className="fardas" id="fardas">
        <span className="olho">Escolha a sua prova</span>
        <h2 className="teko">Qual farda você quer <span>vestir?</span></h2>
        <div className="convite">
          <p className="faixa"><b>7 dias grátis</b><span>Mentoria completa. Sem cartão. Só cadastro.</span></p>
        </div>

        <div className="grade">
          {FARDAS.map((f) => <Farda key={f.slug} f={f} />)}
        </div>

        <div className="abaixo">
          <p className="dica">Escolha a sua prova e crie o seu cadastro em 1 minuto.</p>
          <p className="conhecer"><i>Quer ver como funciona antes?</i>
            {FARDAS.map((f) =>
            <a key={f.slug} href={`${MAG}/${f.slug}`} {...marcar(`${f.slug}-pagina`)}>{f.pagina}</a>
            )}
          </p>
        </div>
      </div>
    </section>);
}

// ── Como é a mentoria (a frase que a home já tinha) ────────────────────────
function Metodo() {
  return (
    <section className="metodo" aria-label="Como é a mentoria">
      <div><b>Trilha pronta</b><span>Semana a semana.</span></div>
      <div><b>Radar</b><span>Mostra onde você erra.</span></div>
      <div><b>O Professor</b><span>Corrige o seu estudo de perto.</span></div>
    </section>);
}

// ── Simulados MAG + aprovados ──────────────────────────────────────────────
const APROVADOS = [
["lucas-cfo", "Lucas, aprovado no CFO"],
["elberth-cho", "Elberth, aprovado no CHO"],
["jackson-cfo", "Jackson, aprovado no CFO"],
["alcantara-cfo", "Alcântara, aprovado no CFO"],
["ataliba-cfo", "Ataliba, aprovado no CFO"],
["cosme-cfo", "Cosme, aprovado no CFO"],
["henrique-cfo", "Henrique, aprovado no CFO"],
["matheus-cfo", "Matheus, aprovado no CFO"]];

function SimuladosEAprovados() {
  return (
    <div className="bloco dupla">
      <section className="caixa simulados" aria-labelledby="simulados-titulo">
        <span className="olho">Grátis · com ranking</span>
        <h2 className="teko" id="simulados-titulo">Simulados MAG</h2>
        <p>50 questões da banca CRS no tempo da prova. Prova ao vivo a cada 15 dias e simulados abertos para fazer agora.</p>
        <div className="simulados-botoes">
          <a href={`${MAG}/lp/simulados?concurso=soldados`} {...marcar("simulados-soldados")}>Soldados (CFSd) <span aria-hidden="true">→</span></a>
          <a href={`${MAG}/lp/simulados?concurso=cfo`} {...marcar("simulados-cfo")}>CFO <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="caixa aprovados" aria-labelledby="aprovados-titulo">
        <span className="olho">Quem estudou certo</span>
        <h2 className="teko" id="aprovados-titulo">O esforço foi <span>deles</span></h2>
        <div className="trilho-caixa">
          {/* A fila aparece duas vezes para o carrossel andar sem emenda. */}
          <div className="trilho">
            {[0, 1].map((volta) => APROVADOS.map(([arquivo, alt]) =>
            <img key={`${volta}-${arquivo}`} src={`/home/aprovado-${arquivo}.webp`}
            alt={volta === 0 ? alt : ""} aria-hidden={volta === 1 ? "true" : undefined}
            width="300" height="375" loading="lazy" />
            ))}
          </div>
        </div>
        <p className="nota">Aprovados nas mentorias da PMMG. Eu dei o caminho certo.</p>
      </section>
    </div>);
}

// ── DO BLOG (3 artigos mais recentes, puxados do painel) ──────────────────
const MAG_SUPABASE_URL = "https://xckxgsbbitgbrlkoivgg.supabase.co";
const MAG_SUPABASE_ANON =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhja3hnc2JiaXRnYnJsa29pdmdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcxMTA4NDcsImV4cCI6MjA4MjY4Njg0N30.pkyNmOOR12BPBlXbA1H6YtboLO0nIL6MDZF4EfgzV44";

// Regra institucional: "Tenente Gustavo" solto vira "Professor Tenente Gustavo".
const comProfessor = (t) => String(t || "").replace(/(?<!Prof\.\s?|Professor\s)\b(Ten\.|Tenente)\s+Gustavo/g, "Professor Tenente Gustavo");

function BlogRecente() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const url = `${MAG_SUPABASE_URL}/rest/v1/blog_posts` +
    `?select=slug,title,category,excerpt,reading_minutes,published_at` +
    `&status=eq.published&order=published_at.desc&limit=3`;
    fetch(url, { headers: { apikey: MAG_SUPABASE_ANON, Authorization: `Bearer ${MAG_SUPABASE_ANON}` } }).
    then((r) => r.ok ? r.json() : []).
    then((rows) => setPosts(Array.isArray(rows) ? rows : [])).
    catch(() => {});
  }, []);

  return (
    <section className="bloco" id="blog" aria-labelledby="blog-titulo">
      <div className="cabeca">
        <div>
          <span className="olho">Do blog</span>
          <h2 className="teko" id="blog-titulo">Estudo, edital e estratégia</h2>
        </div>
        <a className="mais" href="/blog">Ver todos os artigos →</a>
      </div>
      <div className="blog-grade">
        {posts.length === 0 &&
        <a className="artigo" href="/blog">
            <span className="cat">Blog</span>
            <h3>Artigos sobre concursos da PMMG</h3>
            <p>Método de estudo, análise de editais e neurociência da aprendizagem.</p>
            <span className="ler">Ler o blog →</span>
          </a>
        }
        {posts.map((p) =>
        <a key={p.slug} className="artigo" href={`/blog/${p.slug}`}>
            <span className="cat">{p.category || "Artigo"}{p.reading_minutes ? ` · ${p.reading_minutes} min de leitura` : ""}</span>
            <h3>{comProfessor(p.title)}</h3>
            {p.excerpt && <p>{comProfessor(p.excerpt)}</p>}
            <span className="ler">Ler artigo →</span>
          </a>
        )}
      </div>
    </section>);
}

// ── CURSOS MAG AVULSOS (automático) ────────────────────────────────────────
// Puxa da plataforma (Supabase) toda landing/campanha ATIVA criada no painel
// (aba Campanhas). O que não for uma das seis fardas vira uma linha aqui —
// ex.: "Por dentro do CRS da PMMG". Criou landing nova no painel, a linha
// aparece sozinha; desativou a campanha, ela some. Sem mexer neste arquivo.
const FARDA_CODES = ["CFO", "CFSD", "CFS", "CHO"];
// Palavras comuns que não servem de sigla ao garimpar o nome do produto
const CODE_STOPWORDS = ["POR", "DO", "DA", "DE", "DOS", "DAS", "NO", "NA", "EM", "COM", "PMMG", "MAG", "CURSO"];

// Sigla da linha. Prioridade: campo "Sigla do card no site raiz" (card_code,
// preenchido no painel > Campanhas). Depois o apelido curto — a menos que ele
// repita a sigla de uma mentoria (ex.: CRS veio cadastrado como "CFSD"). Por
// último, garimpa uma PALAVRA INTEIRA de 2–4 letras no nome do produto
// (ex.: "CRS" em "POR DENTRO DO CRS PMMG").
function cardCode(c) {
  const own = String(c.card_code || "").trim();
  if (own) return own;
  const short = String(c.display_short || "").trim();
  if (short && !FARDA_CODES.includes(short.toUpperCase())) return short;
  const words = String(c.product_name || "").toUpperCase().split(/[^A-ZÀ-Ú]+/);
  const mined = words.find((w) =>
  w.length >= 2 && w.length <= 4 &&
  !CODE_STOPWORDS.includes(w) && !FARDA_CODES.includes(w)
  );
  return mined || short || "Curso";
}

function useExtraCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const headers = {
      apikey: MAG_SUPABASE_ANON,
      Authorization: `Bearer ${MAG_SUPABASE_ANON}`
    };
    const getJson = (path) =>
    fetch(`${MAG_SUPABASE_URL}/rest/v1/${path}`, { headers }).
    then((r) => r.ok ? r.json() : null).
    catch(() => null);
    Promise.all([
    getJson("landing_campaigns?select=slug,product_name,display_short,card_code,category,hero_subtitle,hero_eyebrow,paid_plan_id,free_plan_id&active=eq.true&order=product_name.asc"),
    getJson("plans?select=id&active=eq.true")]
    ).then(([rows, plans]) => {
      // Curso avulso só aparece se o plano dele (pago ou grátis) estiver ativo.
      // Desativou o plano no painel (ex.: EAP), a linha some — mesmo que a
      // campanha tenha ficado ligada. Se a lista de planos falhar, mostra tudo.
      const ativos = Array.isArray(plans) ? new Set(plans.map((p) => p.id)) : null;
      setCourses((Array.isArray(rows) ? rows : []).filter((c) =>
      c.slug && !FARDA_SLUGS.includes(String(c.slug).toLowerCase()) && (
      !ativos || ativos.has(c.paid_plan_id) || ativos.has(c.free_plan_id))
      ));
    });
  }, []);

  return courses;
}

function CursosAvulsos() {
  const courses = useExtraCourses();
  if (!courses.length) return null;

  return (
    <section className="bloco" aria-labelledby="avulsos-titulo">
      <span className="olho">Cursos MAG avulsos</span>
      <h2 className="teko" id="avulsos-titulo">Um assunto só, sem a mentoria</h2>
      <div className="avulsos">
        {courses.map((c) =>
        <a key={c.slug} className="avulso" href={`${MAG}/${c.slug}`} {...marcar(`${c.slug}-avulso`)}>
            <span className="sigla">{cardCode(c)}</span>
            <span>
              <b>{c.product_name}</b>
              <span className="txt">{c.hero_subtitle || c.hero_eyebrow || "Curso MAG avulso, com acesso imediato."}</span>
            </span>
            <span className="ver">Ver o curso →</span>
          </a>
        )}
      </div>
    </section>);
}

// ── GUIAS DOS CONCURSOS (páginas do próprio site raiz) ─────────────────────
const GUIAS = [
["/concurso-pmmg", "Concurso PMMG"],
["/concurso-soldado-pmmg", "Soldado (CFSd)"],
["/concurso-oficial-pmmg", "Oficial (CFO)"],
["/concurso-sargento-pmmg", "Sargento (CFS)"],
["/cho-pmmg", "CHO"],
["/edital-pmmg", "Edital PMMG"],
["/curso-preparatorio-pmmg", "Curso preparatório PMMG"]];

function Guias() {
  return (
    <section className="bloco" aria-labelledby="guias-titulo">
      <span className="olho">Guias dos concursos</span>
      <h2 className="teko" id="guias-titulo">Requisitos, salário e edital</h2>
      <div className="guias">
        {GUIAS.map(([href, nome]) => <a key={href} href={href}>{nome}</a>)}
      </div>
    </section>);
}

// ── Rodapé ─────────────────────────────────────────────────────────────────
function Rodape() {
  return (
    <footer>
      <nav className="rodape" aria-label="Outros caminhos">
        <a href={`${MAG}/auth`}>Já sou aluno · Entrar</a>
        <a href="https://wa.me/message/TY7LCCWSM73UN1" target="_blank" rel="noopener">Falar no WhatsApp</a>
        <a href="https://www.instagram.com/proftenentegustavo/" target="_blank" rel="noopener">Instagram</a>
        <a href="https://www.youtube.com/@Prof.TenenteGustavoPMMG" target="_blank" rel="noopener">YouTube</a>
      </nav>
      <p className="assinatura">© 2026 · Mentoria MAG · Método de Aprendizagem Guiada · Professor Tenente Gustavo<br />Mentoria privada, sem vínculo oficial com as instituições.</p>
    </footer>);
}

// ── APP ────────────────────────────────────────────────────────────────────
function App() {
  return (
    <div className="pagina">
      <Topo />
      <main>
        <Abre />
        <Metodo />
        <SimuladosEAprovados />
        <BlogRecente />
        <CursosAvulsos />
        <Guias />
      </main>
      <Rodape />
    </div>);
}

export default App;
