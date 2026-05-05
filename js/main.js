// main.js — Navigation toggle & scroll effects

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');

  // Toggle mobile menu
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('open');
  });

  // Close menu on link click & handle active state
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('open');

      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Scroll shadow on navbar
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Active link on scroll (Intersection Observer)
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-50% 0px -50% 0px' }
  );

  sections.forEach(section => observer.observe(section));

  // Dark mode toggle
  const themeToggle = document.getElementById('theme-toggle');

  // Scroll animations with Intersection Observer
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  const animateObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.addEventListener('transitionend', () => {
            entry.target.style.willChange = 'auto';
          }, { once: true });
          animateObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  animateElements.forEach(el => animateObserver.observe(el));

  // Section title underline animation
  const sectionTitles = document.querySelectorAll('.section-title');
  const titleObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          titleObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  sectionTitles.forEach(el => titleObserver.observe(el));

  // Skill bar fill animation
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  skillFills.forEach(el => skillObserver.observe(el));

  // Hero avatar floating animation (starts after entrance)
  const heroAvatar = document.querySelector('.hero-avatar-img');
  if (heroAvatar) {
    setTimeout(() => {
      heroAvatar.classList.add('animate-in');
    }, 800);
  }

  // Internal demo navigation: keep current host, switch only the port.
  const demoLinks = document.querySelectorAll('.demo-link');
  if (demoLinks.length) {
    const demoPorts = {
      1: '9001',
      2: '9002',
      3: '9003'
    };

    demoLinks.forEach(link => {
      const num = link.getAttribute('data-demo');
      const demoPort = demoPorts[num];
      if (demoPort) {
        link.setAttribute('href', '#');
        link.removeAttribute('target');
        link.addEventListener('click', event => {
          event.preventDefault();

          const demoUrl = new URL(window.location.href);
          demoUrl.port = demoPort;
          demoUrl.pathname = '/';
          demoUrl.search = '';
          demoUrl.hash = '';
          window.location.assign(demoUrl.href);
        });
      }
    });
  }
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
  }

  // Restore saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // ===== i18n (Internationalization) =====
  const translations = {
    zh: {
      'page.title': '个人简历',
      'nav.home': '首页',


      'nav.projects': '项目经历',
      'nav.skills': '技能',

      'nav.blog': '博客',
      'nav.contact': '联系方式',
      'hero.name': '张明',
      'hero.tagline': '前端开发工程师 · 用代码构建优质体验',
      'hero.bio': '专注于 React 与 TypeScript 生态，拥有丰富的中后台系统与移动端 H5 开发经验。热衷于探索前端工程化与性能优化，追求代码质量与用户体验的平衡。',
      'hero.contact': '联系我',
      'hero.projects': '查看项目',
      'blog.title': '博客',
      'blog.desc': '分享前端开发、技术思考与工程实践',
      'blog.back': '← 返回博客',
      'exp.present': '至今',
      'section.projects': '项目经历',
      'proj.1.name': 'SmartChat 智能客服系统',
      'proj.1.desc': '基于 WebSocket 的实时智能客服系统，支持多租户、会话排队、快捷回复与消息持久化，前端采用 React + Zustand 状态管理，后端 Node.js + MongoDB。',
      'proj.1.h1': 'WebSocket 长连接 + 自动重连机制，消息送达率 99.9%',
      'proj.1.h2': '多租户隔离架构，支持千级并发会话，响应延迟低于 100ms',
      'proj.2.name': 'DataV 数据可视化大屏',
      'proj.2.desc': '面向运营团队的数据可视化大屏，支持拖拽布局、多数据源接入与实时刷新，内置 20+ 图表组件，采用 Vue 3 + ECharts 实现，后端 Python + FastAPI。',
      'proj.2.h1': '拖拽式画布编辑器，支持自由布局、对齐辅助与组件缩放',
      'proj.2.h2': 'WebSocket 实时推送 + 定时轮询双模式，数据延迟低于 500ms',
      'proj.3.name': 'ShopEase 电商平台前端',
      'proj.3.desc': '全栈电商平台前端，包含商品浏览、购物车、订单管理与支付流程，采用 React + Next.js 实现 SSR/SSG 混合渲染，Tailwind CSS 构建响应式 UI。',
      'proj.3.h1': 'Next.js App Router + ISR 策略，首屏 LCP 低于 1.2s，Lighthouse 评分 95+',
      'proj.3.h2': '购物车状态持久化 + 离线缓存，断网后恢复自动同步',
      'proj.4.name': '个人简历网站',
      'proj.4.desc': '响应式个人简历网站，无框架依赖，采用语义化 HTML、CSS 变量体系与移动端优先设计，支持深色模式、中英文切换、滚动动画与博客模块。',
      'proj.4.h1': '基于 CSS 变量实现主题系统，一键切换深色/浅色模式',
      'proj.4.h2': '原生 JS 实现 i18n 国际化，通过 data 属性驱动文案替换',
      'proj.source': '源码',
      'proj.demo': '演示',
      'section.skills': '技能',
      'skills.core': '核心技能',
      'skills.tools': '工具 & 技术',
      'section.contact': '联系方式',
      'contact.email': '邮箱',
      'contact.location': '所在地',
      'contact.location.value': '北京市',
    },
    en: {
      'page.title': 'Resume',
      'nav.home': 'Home',


      'nav.projects': 'Projects',
      'nav.skills': 'Skills',

      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'hero.name': 'Zhang Ming',
      'hero.tagline': 'Frontend Developer · Building great experiences with code',
      'hero.bio': 'Focused on the React and TypeScript ecosystem, with extensive experience in enterprise admin systems and mobile H5 projects. Passionate about frontend engineering and performance optimization, pursuing a balance between code quality and user experience.',
      'hero.contact': 'Contact Me',
      'hero.projects': 'View Projects',
      'blog.title': 'Blog',
      'blog.desc': 'Sharing front-end development, technical thinking, and engineering practices',
      'blog.back': '← Back to Blog',
      'exp.present': 'Present',
      'section.projects': 'Projects',
      'proj.1.name': 'SmartChat - Intelligent Customer Service System',
      'proj.1.desc': 'A real-time intelligent customer service system based on WebSocket, supporting multi-tenancy, session queuing, quick replies and message persistence. Frontend built with React + Zustand, backend with Node.js + MongoDB.',
      'proj.1.h1': 'WebSocket long connection + auto-reconnect mechanism, message delivery rate 99.9%',
      'proj.1.h2': 'Multi-tenant isolation architecture, supports thousands of concurrent sessions, response latency under 100ms',
      'proj.2.name': 'DataV - Data Visualization Dashboard',
      'proj.2.desc': 'Data visualization dashboard for operations teams, supporting drag-and-drop layout, multi-datasource integration and real-time refresh. Built-in 20+ chart components, implemented with Vue 3 + ECharts, backend Python + FastAPI.',
      'proj.2.h1': 'Drag-and-drop canvas editor with free layout, alignment guides and component scaling',
      'proj.2.h2': 'WebSocket real-time push + polling dual mode, data latency under 500ms',
      'proj.3.name': 'ShopEase - E-commerce Platform Frontend',
      'proj.3.desc': 'Full-stack e-commerce platform frontend with product browsing, shopping cart, order management and payment flow. Built with React + Next.js for SSR/SSG hybrid rendering, Tailwind CSS for responsive UI.',
      'proj.3.h1': 'Next.js App Router + ISR strategy, LCP under 1.2s, Lighthouse score 95+',
      'proj.3.h2': 'Shopping cart state persistence + offline cache, auto-sync after reconnection',
      'proj.4.name': 'Personal Resume Website',
      'proj.4.desc': 'A responsive personal resume website with no framework dependencies, built with semantic HTML, CSS variable system and mobile-first design. Supports dark mode, Chinese/English switching, scroll animations and blog module.',
      'proj.4.h1': 'Theme system based on CSS variables, one-click dark/light mode switching',
      'proj.4.h2': 'Native JS i18n implementation, driven by data attributes for text replacement',
      'proj.source': 'Source',
      'proj.demo': 'Demo',
      'section.skills': 'Skills',
      'skills.core': 'Core Skills',
      'skills.tools': 'Tools & Technologies',
      'section.contact': 'Contact',
      'contact.email': 'Email',
      'contact.location': 'Location',
      'contact.location.value': 'Beijing',
    },
  };

  function applyLang(lang) {
    const dict = translations[lang] || translations.zh;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    const langToggle = document.getElementById('lang-toggle');
    langToggle.textContent = lang === 'en' ? '中' : 'EN';
    langToggle.setAttribute('aria-label', lang === 'en' ? '切换为中文' : 'Switch to English');
  }

  const savedLang = localStorage.getItem('lang') || 'zh';
  applyLang(savedLang);

  document.getElementById('lang-toggle').addEventListener('click', () => {
    const current = localStorage.getItem('lang') || 'zh';
    const next = current === 'zh' ? 'en' : 'zh';
    applyLang(next);
    localStorage.setItem('lang', next);
  });
});
