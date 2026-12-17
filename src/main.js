
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="header">
    <div class="container header-content">
      <a href="#" class="logo">Natália<span>.</span></a>

      <nav class="navigation">
        <a href="#inicio" data-i18n="navHome">Início</a>
        <a href="#artigos" data-i18n="navArticles" >Artigos</a>
        <a href="#projetos" data-i18n="navProjects" >Projetos</a>
        <a href="#sobre" data-i18n="navAbout" >Sobre mim</a>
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
        ESTATÍSTICA · CIÊNCIA DE DADOS</span>

        <h1>
  Explorando dados.<br />
  <span>Revelando padrões.</span>
</h1>

        <p class="hero-description">
          Transformando dados em conhecimento por meio da
          Estatística, da programação e da análise de dados.
        </p>

        <div class="hero-buttons">
          <a href="#projetos" class="button button-primary">
            Conheça meus projetos
          </a>

          <a href="#artigos" class="button button-secondary">
            Ler artigos
          </a>
        </div>
      </div>

      <div class="hero-art" aria-hidden="true">
        <div class="art-circle circle-one"></div>
        <div class="art-circle circle-two"></div>
        <div class="art-circle circle-three"></div>
        <div class="art-orbit orbit-one"></div>
        <div class="art-orbit orbit-two"></div>
        <div class="art-dot dot-one"></div>
        <div class="art-dot dot-two"></div>
        <div class="art-dot dot-three"></div>
        <div class="art-dot dot-four"></div>
      </div>
    </section>

    <section class="intro container">
      <p>
        Um espaço dedicado à análise de dados, e à investigação
        estatística.
      </p>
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

    <section class="about-section" id="sobre">
      <div class="container about-grid">

        <div class="about-decoration">
          <div class="about-initials">NE</div>
          <div class="about-decoration-text">
            ESTATÍSTICA<br />
            CIÊNCIA DE DADOS<br />
            CONHECIMENTO
          </div>
        </div>

        <div class="about-content">
          <span class="eyebrow" data-i18n="aboutEyebrow" >UM POUCO SOBRE MIM</span>

          <h2 data-i18n="aboutTitle" >Dados, conhecimento e curiosidade.</h2>

          <p data-i18n="aboutParagraph1">
            Sou graduada em Estatística pela Universidade Federal
            do Rio Grande do Norte (UFRN), com interesse em utilizar
            métodos estatísticos e ferramentas computacionais para
            investigar problemas e transformar dados em informação.
          </p>

          <p data-i18n="aboutParagraph2">
            Tenho experiência com análise de dados e bioestatística,
            além de conhecimentos em programação e modelagem
            estatística. Busco aprofundar meus estudos em Ciência
            de Dados, Machine Learning e séries temporais.
          </p>

          <div class="skills">
            <span>R</span>
            <span>Python</span>
            <span>SQL</span>
            <span>Power BI</span>
            <span>Machine Learning</span>
            <span>Estatística</span>
          </div>
        </div>

      </div>
    </section>

    <section class="contact-section" id="contato">
      <div class="container contact-content">
        <span class="eyebrow" data-i18n="contactEyebrow" >VAMOS CONVERSAR?</span>

        <h2 data-i18n="contactTitle">Vamos transformar dados em novas possibilidades?</h2>

        <p data-i18n="contactDescription">
          Estou aberta a oportunidades profissionais, projetos
          e conexões nas áreas de Estatística e Ciência de Dados.
        </p>

        <a
          href="mailto:seuemail@exemplo.com"
          class="button button-primary"
          data-i18n="contactButton"
        >
          Entre em contato
        </a>

        <div class="social-links">
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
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
aboutParagraph1: 'Sou graduada em Estatística pela Universidade Federal do Rio Grande do Norte (UFRN), com interesse em utilizar métodos estatísticos e ferramentas computacionais para investigar problemas e transformar dados em informação.',
aboutParagraph2: 'Tenho experiência com análise de dados e bioestatística, além de conhecimentos em programação e modelagem estatística. Busco aprofundar meus estudos em Ciência de Dados, Machine Learning e séries temporais.',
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
aboutParagraph1: 'I hold a degree in Statistics from the Federal University of Rio Grande do Norte (UFRN), with an interest in using statistical methods and computational tools to investigate problems and transform data into information.',
aboutParagraph2: 'I have experience in data analysis and biostatistics, as well as knowledge of programming and statistical modeling. I aim to deepen my studies in Data Science, Machine Learning and time series.',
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