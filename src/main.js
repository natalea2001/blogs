
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="header">
    <div class="container header-content">
      <a href="#" class="logo">Natália Ernesto <span></span></a>

      <nav class="navigation">
        <a href="#inicio" data-i18n="navHome">Início</a>
        <a href="#artigos" data-i18n="navArticles" >Artigos</a>
        <a href="#projetos" data-i18n="navProjects" >Projetos</a>
        <a href="#contato" data-i18n="navContact" >Contato</a>
      </nav>

      <div class="header-actions">
        <div class="language">
  <button class="language-button active" data-language="pt">PT</button>
  <span>|</span>
  <button class="language-button" data-language="en">EN</button>
</div>
        <button class="theme-button" aria-label="Alternar tema">☼</button>
      </div>
    </div>
  </header>

  <main>
    <section class="hero container" id="inicio">
      <div class="hero-content">
        <span class="eyebrow" data-i18n="heroEyebrow" >
        ESTATÍSTICA · CIÊNCIA DE DADOS · INTELIGÊNCIA ARTIFICIAL </span>

        <h1>
  Sobre mim
  <span> </span>
</h1>

        <p class="hero-description">
          Sou bacharela em Estatística pela Universidade Federal do Rio Grande do Norte (UFRN),
           gosto de utilizar métodos estatísticos e ferramentas computacionais para investigar
            problemas e transformar dados em informação. Também gosto de me aventurar no mundo da IA,
            unindo minha criatividade aos recursos disponibilizados por essas ferramentas fantásticas. <br> 
            Você vai encontrar alguns dos meus projetos mais legais por aqui :)
        </p>

        <div class="skills">
  <span>R</span>
  <span>Python</span>
  <span>SQL</span>
  <span>Power BI</span>
  <span>Machine Learning</span>
  <span>Estatística</span>
</div>


        <div class="hero-buttons">
          <a href="#projetos" class="button button-primary">
            Conheça meus projetos
          </a>

          <a href="#artigos" class="button button-secondary">
            Ler artigos
          </a>
        </div>
      </div>

      <div class="hero-art">
  <img src="/minha-foto.jpg" alt="Minha foto de perfil">
  <span class="decoration symbol-one">Σ</span>
<span class="decoration symbol-two">μ</span>
<span class="decoration symbol-three">β</span>
<span class="decoration heart heart-one">♡</span>
<span class="decoration heart heart-two">♥</span>
<span class="decoration heart heart-three">♡</span>
<span class="decoration heart heart-four">♥</span>
</div>
    </section>

<section class="articles-section" id="artigos">
  <div class="container">

    <div class="section-heading">
      <span class="eyebrow" data-i18n="articlesEyebrow">PUBLICAÇÕES</span>
      <h2 data-i18n="articlesTitle">Últimas publicações</h2>
      <p data-i18n="articlesDescription">
        Reflexões, estudos e conteúdos sobre Estatística
        e Ciência de Dados.
      </p>
    </div>

    <div class="articles-grid">

      <article class="article-card">
        <div class="article-image">
          <span>01</span>
        </div>
        <div class="article-content">
          <span class="article-category">Estatística</span>
          <h3>Correlação não significa causalidade</h3>
          <p>
            Uma análise sobre como interpretar relações
            entre variáveis.
          </p>
          <span class="article-date">Em breve</span>
        </div>
      </article>

      <article class="article-card">
        <div class="article-image">
          <span>02</span>
        </div>
        <div class="article-content">
          <span class="article-category">Machine Learning</span>
          <h3>Como avaliar um modelo de classificação?</h3>
          <p>
            Acurácia, precisão, recall e matriz de confusão
            na prática.
          </p>
          <span class="article-date">Em breve</span>
        </div>
      </article>

      <article class="article-card">
        <div class="article-image">
          <span>03</span>
        </div>
        <div class="article-content">
          <span class="article-category">Séries Temporais</span>
          <h3>O que uma série temporal pode revelar?</h3>
          <p>
            Tendência, sazonalidade e previsões com R.
          </p>
          <span class="article-date">Em breve</span>
        </div>
      </article>

    </div>
  </div>
</section>

    <section class="projects-section" id="projetos">
      <div class="container">

        <div class="section-heading">
          <span class="eyebrow" data-i18n="projectsEyebrow">PORTFÓLIO</span>
          <h2 data-i18n="projectsTitle">Projetos em destaque</h2>
          <p data-i18n="projectsDescription">
            Trabalhos que exploram dados, métodos estatísticos
            e soluções para problemas reais.
          </p>
        </div>

        <div class="projects-grid">

          <article class="project-card">
            <div class="project-number">01</div>
            <span class="project-category" data-i18n="project1Category" >ANÁLISE DE DADOS · BI</span>
            <h3 data-i18n="project1Title" >Análise de acidentes de trânsito</h3>
            <p data-i18n="project1Description">
              Exploração e tratamento de dados de acidentes
              rodoviários, utilizando SQL e visualização de dados
              para identificar padrões e características.
            </p>
            <div class="project-tags">
              <span>PostgreSQL</span>
              <span>SQL</span>
              <span>Power BI</span>
            </div>
            <a href="#" class="project-link">Conhecer projeto ↗</a>
          </article>

          <article class="project-card">
            <div class="project-number">02</div>
            <span class="project-category" data-i18n="project2Category" >ESTATÍSTICA · SÉRIES TEMPORAIS</span>
            <h3 data-i18n="project2Title" >Modelo BeTo-GAR(1)</h3>
            <p data-i18n="project2Description">
              Estudo de um modelo de regressão dinâmico
              autorregressivo para séries temporais de
              contagens, com simulações e estimação.
            </p>
            <div class="project-tags">
              <span>R</span>
              <span>Estatística</span>
              <span>Modelagem</span>
            </div>
            <a href="./projetos/beto-gar.html" class="project-link">Conhecer projeto ↗</a>
          </article>

          <article class="project-card">
            <div class="project-number">03</div>
            <span class="project-category" data-i18n="project3Category" >BIOESTATÍSTICA · REGRESSÃO</span>
            <h3 data-i18n="project3Title" >Análise de dados epidemiológicos</h3>
            <p data-i18n="project3Description">
              Investigação da associação entre fatores de
              exposição e ocorrência de câncer, utilizando
              análise descritiva e regressão logística.
            </p>
            <div class="project-tags">
              <span>R</span>
              <span>Bioestatística</span>
              <span>Regressão logística</span>
            </div>
            <a href="#" class="project-link">Conhecer projeto ↗</a>
          </article>

        </div>
      </div>
    </section>
<section class="contact-section" id="contato">
  <div class="container contact-content">

    <span class="eyebrow" data-i18n="contactEyebrow">
      VAMOS CONVERSAR?
    </span>

    <a
      href="mailto:nataliaernestodev@gmail.com"
      class="button button-primary"
      data-i18n="contactButton"
    >
      Entre em contato
    </a>

    <div class="social-links">
      <a href="https://www.linkedin.com/in/nat%C3%A1lia-ernesto-952704293/" target="_blank" rel="noopener noreferrer">
        LinkedIn ↗
      </a>
      <a href="https://github.com/natalea2001" target="_blank" rel="noopener noreferrer">
        GitHub ↗
      </a>
    </div>

  </div>
</section>

  </main>
`

const themeButton = document.querySelector('.theme-button')

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode')

  const isDark = document.body.classList.contains('dark-mode')

  themeButton.textContent = isDark ? '☀' : '☼'
})

const translations = {
  pt: {
    navHome: 'Início',
    navArticles: 'Artigos',
    navProjects: 'Projetos',
    navAbout: 'Sobre mim',
    navContact: 'Contato',
    heroEyebrow: 'ESTATÍSTICA · CIÊNCIA DE DADOS',
    projectsEyebrow: 'PORTFÓLIO',
projectsTitle: 'Projetos em destaque',
projectsDescription: 'Trabalhos que exploram dados, métodos estatísticos e soluções para problemas reais.',
project1Category: 'ANÁLISE DE DADOS · BI',
project1Title: 'Análise de acidentes de trânsito',
project1Description: 'Exploração e tratamento de dados de acidentes rodoviários, utilizando SQL e visualização de dados para identificar padrões e características.',

project2Category: 'ESTATÍSTICA · SÉRIES TEMPORAIS',
project2Title: 'Modelo BeTo-GAR(1)',
project2Description: 'Estudo de um modelo de regressão dinâmico autorregressivo para séries temporais de contagens, com simulações e estimação.',

project3Category: 'BIOESTATÍSTICA · REGRESSÃO',
project3Title: 'Análise de dados epidemiológicos',
project3Description: 'Investigação da associação entre fatores de exposição e ocorrência de câncer, utilizando análise descritiva e regressão logística.',
aboutEyebrow: 'UM POUCO SOBRE MIM',
aboutTitle: 'Dados, conhecimento e curiosidade.',
aboutParagraph1: 'Sou bacharela em Estatística pela Universidade Federal do Rio Grande do Norte (UFRN), gosto de utilizar métodos estatísticos e ferramentas computacionais para investigar problemas e transformar dados em informação.',
aboutParagraph2: 'Também gosto de me aventurar no mundo da IA, unindo minha criatividade aos recursos disponibilizados por essas ferramentas fantásticas.Você vai encontrar alguns dos meus projetos mais legais por aqui :)',
contactEyebrow: 'VAMOS CONVERSAR?',
contactTitle: 'Vamos transformar dados em novas possibilidades?',
contactDescription: 'Estou aberta a oportunidades profissionais, projetos e conexões nas áreas de Estatística e Ciência de Dados.',
contactButton: 'Entre em contato',
articlesEyebrow: 'PUBLICAÇÕES',
articlesTitle: 'Últimas publicações',
articlesDescription: 'Reflexões, estudos e conteúdos sobre Estatística e Ciência de Dados.'
  },

  en: {
    navHome: 'Home',
    navArticles: 'Articles',
    navProjects: 'Projects',
    navAbout: 'About me',
    navContact: 'Contact',
    heroEyebrow: 'STATISTICS · DATA SCIENCE',
    projectsEyebrow: 'PORTFOLIO',
projectsTitle: 'Featured projects',
projectsDescription: 'Projects exploring data, statistical methods and solutions to real-world problems.',
project1Category: 'DATA ANALYSIS · BI',
project1Title: 'Traffic accident analysis',
project1Description: 'Exploration and processing of road accident data using SQL and data visualization to identify patterns and characteristics.',

project2Category: 'STATISTICS · TIME SERIES',
project2Title: 'BeTo-GAR(1) Model',
project2Description: 'Study of a dynamic first-order autoregressive regression model for count time series, including simulations and parameter estimation.',

project3Category: 'BIOSTATISTICS · REGRESSION',
project3Title: 'Epidemiological data analysis',
project3Description: 'Investigation of the association between exposure factors and cancer occurrence using descriptive analysis and logistic regression.',
aboutEyebrow: 'A LITTLE ABOUT ME',
aboutTitle: 'Data, knowledge and curiosity.',
aboutParagraph1: 'I hold a B.Sc degree in Statistics from the Federal University of Rio Grande do Norte (UFRN). I enjoy using statistical methods and computational tools to investigate problems and turn data into insights.',
aboutParagraph2: 'I also like to explore the world of AI, combining my creativity with the capabilities of these amazing tools.You will find some of my coolest projects here :)',
contactEyebrow: "LET'S TALK?",
contactTitle: 'Shall we turn data into new possibilities?',
contactDescription: 'I am open to professional opportunities, projects and connections in Statistics and Data Science.',
contactButton: 'Get in touch',
articlesEyebrow: 'PUBLICATIONS',
articlesTitle: 'Latest publications',
articlesDescription: 'Insights, studies and content about Statistics and Data Science.'

  }

  
}

const languageButtons = document.querySelectorAll('.language-button')

languageButtons.forEach(button => {
  button.addEventListener('click', () => {
    const language = button.dataset.language

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n
      const translatedText = translations[language][key]

      if (translatedText) {
        element.textContent = translatedText
      }
    })

    languageButtons.forEach(item => {
      item.classList.remove('active')
    })

    button.classList.add('active')

    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  })
})