'use client'; 

import React, { useState, useEffect, useRef, Suspense } from 'react';
// import Image from 'next/image'; // Removido - Esta era a causa do erro

// --- Dependências do WebGL ---
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';

// --- Ícones (Simples, para o Header) ---
const Mail = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const Linkedin = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

// --- ÍCONE: Play (para placeholder de vídeo) ---
const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-white transition-colors">
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

// --- ÍCONE: YouTube ---
const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-youtube">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2A29 29 0 0 0 12 2.15a29 29 0 0 0-8.6.27 2.78 2.78 0 0 0-1.94 2C2.15 8 2 12 2 12s0 4 .56 5.58a2.78 2.78 0 0 0 1.94 2A29 29 0 0 0 12 21.85a29 29 0 0 0 8.6-.27 2.78 2.78 0 0 0 1.94-2C22.85 16 23 12 23 12s0-4-.46-5.58z"></path>
    <polygon points="10 15 15 12 10 9 10 15"></polygon>
  </svg>
);

// --- ÍCONE: Placeholder de Logo (Esportes na TV) ---
const LogoPlaceholderIcon = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white/70">
    <rect width="100" height="100" rx="16" fill="currentColor" fillOpacity="0.1"/>
    {/* Tela da TV */}
    <rect x="15" y="25" width="70" height="45" rx="8" stroke="currentColor" strokeWidth="2.5"/>
    {/* Bola de futebol (simplificada) */}
    <circle cx="50" cy="47.5" r="10" stroke="currentColor" strokeWidth="2.5" />
    <path d="M50 37.5L45 42.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M50 57.5L45 52.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M50 37.5L55 42.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M50 57.5L55 52.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M41.5 47.5L46.5 47.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M58.5 47.5L53.5 47.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Base da TV */}
    <line x1="35" y1="80" x2="65" y2="80" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
    <line x1="50" y1="70" x2="50" y2="80" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);


// --- DADOS DO PERFIL ---
const profileData = {
  name: "Nicolas dos Santos Almino",
  title: "Produção de Mídia & Web Developer", 
  email: "nicolas.almino@hotmail.com",
  linkedIn: "https://www.linkedin.com/in/nicolasalmino",
};

const summary = "Estudante de Ciências da Computação e Técnico em Desenvolvimento de Sistemas com experiência prática em produção de mídia digital (filmagem, edição) e gerenciamento de mídias sociais.";

const experiences = [
  {
    title: 'Editor de Mídia e Gestor de Comunidade (PJ)',
    company: 'Grupo Camará Capoeira',
    duration: '09/2025 - Atual',
    tasks: [
      'Responsável pela filmagem, produção e edição de vídeos para o Ponto de Cultura Camará.',
      'Gerenciamento estratégico das mídias sociais da associação.',
    ],
  },
  {
    title: 'Produtor de Mídia (Estágio)',
    company: 'Ecossistema Fronteiras da Inovação',
    duration: '08/2025 - Atual',
    tasks: [
      'Atuação na cobertura de eventos com filmagem, produção e edição de vídeos.',
      'Gerenciamento de mídias e desenvolvimento/entrega de website para hospedagem de conteúdo.',
    ],
  },
];

const skills = [
  {
    category: 'Produção de Mídia & Marketing',
    items: ['Edição de Vídeo', 'CapCut', 'Blender (VSE)', 'OpenShot', 'Canva', 'Gerenciamento de Mídias Sociais', 'WordPress', 'Elementor'],
  },
  {
    category: 'Background Técnico (TI)',
    items: ['HTML5 & CSS3', 'JavaScript', 'React', 'Node.js', 'Python', 'Rust', 'Git', 'Linux', 'Docker'],
  },
  {
    category: 'Soft Skills',
    items: ['Proatividade', 'Liderança', 'Solução de Problemas', 'Aprendizado Rápido', 'Adaptabilidade', 'Gestão de Prazos', 'Comunicação'],
  }
];

// --- COMPONENTES DE INTERAÇÃO ---

function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.unobserve(entry.target); 
      }
    }, options); // As opções (incluindo threshold) são passadas aqui

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]); // Adiciona options às dependências

  return [ref, isIntersecting];
}

// HOOK REMOVIDO: useThemeOnScroll foi removido pois entrava em conflito
// com o design de stacking, onde cada seção precisa de um fundo persistente.

function ScrollReveal({ children, delay = 0 }) {
  // MODIFICAÇÃO: Alterado o threshold para 0.8 (80%)
  // A animação só começa quando 80% do componente está visível.
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.8 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out`}
      style={{
        opacity: isIntersecting ? 1 : 0,
        transform: isIntersecting ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function MouseGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      className="fixed z-0 w-[400px] h-[400px] bg-blue-800/20 rounded-full pointer-events-none"
      style={{
        background: 'radial-gradient(circle, rgba(29, 78, 216, 0.15) 0%, rgba(29, 78, 216, 0) 60%)',
        transform: `translate(${position.x - 200}px, ${position.y - 200}px)`,
        transition: 'transform 0.1s ease-out',
        willChange: 'transform',
      }}
    />
  );
}


// --- COMPONENTES DO WEBGL (react-three-fiber) (mantidos) ---
// ... (ShaderPlane, ShaderBackground, etc. permanecem os mesmos) ...
// (O código WebGL não foi colado aqui para economizar espaço, 
// mas ele está incluído no seu arquivo original e permanece inalterado)

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
  }

  float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);

    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.y * u.x;
  }

  #define OCTAVES 4
  float fbm(vec2 st) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 0.0;
    
    for(int i = 0; i < OCTAVES; i++) {
      value += amplitude * noise(st);
      st *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 st = vUv;
    st.x *= 2.0; 
    st += uMouse * 0.1; 
    
    float time = uTime * 0.1;
    
    float n = fbm(st + time);
    
    vec3 color = vec3(0.05, 0.1, 0.25); // Tom azulado
    color += n * 0.3; 
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderPlane() {
  const materialRef = useRef();
  const [mouse, setMouse] = useState(new THREE.Vector2());

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse(new THREE.Vector2(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      ));
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
      materialRef.current.uniforms.uMouse.value.lerp(mouse, 0.05); 
    }
  });

  const uniforms = {
    uTime: { value: 0.0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  };

  return (
    <mesh>
      <planeGeometry args={[10, 10, 20, 20]} /> 
      <shaderMaterial
        ref={materialRef}
        args={[{ uniforms, vertexShader, fragmentShader }]}
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
      />
    </mesh>
  );
}

function ShaderBackground() {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-[-1] opacity-70">
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 2], fov: 75 }}>
          <ShaderPlane />
        </Canvas>
      </Suspense>
    </div>
  );
}


// --- COMPONENTES DA PÁGINA (Layout) ---
// (Os componentes de Seção: Header, HeroSection, AboutSection, etc. 
// permanecem os mesmos. Eles não precisam ser alterados.)

/**
 * Header Fixo - Estilo Vasava (limpo)
 */
function Header({ data }) {
  return (
    // Header agora tem um fundo sólido escuro para se misturar
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm transition-colors duration-300">
      <nav className="max-w-5xl mx-auto p-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold text-white transition-colors hover:text-blue-300">
          {data.name}
        </a>
        <div className="flex items-center space-x-6">
          <a href={`mailto:${data.email}`} className="text-gray-300 transition-colors hover:text-white" title="Email">
            <Mail />
          </a>
          <a href={data.linkedIn} target="_blank" rel="noopener noreferrer" className="text-gray-300 transition-colors hover:text-white" title="LinkedIn">
            <Linkedin />
          </a>
        </div>
      </nav>
    </header>
  );
}

/**
 * Seção Hero (Tela Cheia)
 */
function HeroSection() {
  return (
    // Removida a classe 'min-h-screen' daqui, pois será controlada pelo wrapper
    <section className="flex flex-col items-center justify-center text-center relative pt-20">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight">
        NICOLAS ALMINO
      </h1>
      <h2 className="text-2xl md:text-3xl font-light text-blue-300 mt-4">
        Produção de Mídia & Web Developer
      </h2>
      <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-6">
        Programando ideias e editando sonhos.
      </p>
      <a href="#about" className="mt-10 inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300
                        hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30 transform hover:scale-105">
        Conheça meu trabalho
      </a>
    </section>
  );
}

/**
 * Seção "Sobre" (MODIFICADA - Sem glass-card)
 */
function AboutSection({ text }) {
  return (
    <section id="about" className="w-full">
      {/* Layout em grid: Imagem na esquerda, texto na direita */}
      <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-center">
        
        {/* Coluna da Imagem (1:1) */}
        <div className="md:col-span-1 flex justify-center">
          {/* CORRIGIDO: Trocado <Image> por <img> e removido prop 'priority' */}
          <img
            src="/nicolas.png" 
            alt="Foto de perfil de Nicolas Almino"
            width="300" // Proporção 1:1
            height="300" // Proporção 1:1
            className="rounded-2xl w-full max-w-[300px] mx-auto aspect-square object-cover shadow-lg border-2 border-white/10"
          />
        </div>
        
        {/* Coluna do Texto */}
        <div className="md:col-span-2">
          <h3 className="text-4xl font-bold text-white mb-6">Sobre mim</h3>
          <p className="text-lg text-gray-300 leading-relaxed">
            {text}
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * NOVA SEÇÃO: Projeto em Destaque (Estilo Vasava) - AJUSTADA PARA VÍDEO 9:16 E LINK YOUTUBE
 */
function FeaturedProjectSection() {
  // MODIFICAÇÃO: Ref para o vídeo
  const videoRef = useRef(null);

  // MODIFICAÇÃO: Lógica para controlar o play/pause do vídeo com IntersectionObserver
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // 1. Configura o Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        // entry.isIntersecting diz se o elemento está *qualquer* porcentagem na tela
        if (entry.isIntersecting) {
          // Tenta dar play (necessário para mobile)
          const playPromise = videoElement.play();
          if (playPromise !== undefined) {
            playPromise.catch(error => {
              // Autoplay foi bloqueado, o que é normal em browsers mobile.
              // O vídeo continuará mudo e com 'playsInline', mas pode não tocar.
              console.warn("Autoplay do vídeo bloqueado:", error);
            });
          }
        } else {
          // Para e reseta o vídeo quando ele sai completamente da tela
          videoElement.pause();
          videoElement.currentTime = 0; // Reseta para o início
        }
      },
      {
        root: null, // Observa em relação ao viewport
        threshold: 0.1 // Dispara quando 10% entra (play) ou 10% sai (pause)
      }
    );

    // 2. Começa a observar o elemento de vídeo
    observer.observe(videoElement);

    // 3. Limpa o observer quando o componente desmontar
    return () => {
      if (videoElement) {
        observer.unobserve(videoElement);
      }
    };
  }, []); // O array vazio [] garante que isso rode apenas uma vez (na montagem)


  return (
    <section 
      id="featured-project" 
      className="w-full overflow-hidden" 
    >
      {/* Grid de 2 colunas: Texto na esquerda, Vídeo na direita */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Coluna de Texto */}
        <div>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6">
            <div>
              {/* Título com a fonte Story Script */}
              <h4 className="font-story-script text-6xl font-bold text-white mb-2">
                Grupo Camará Capoeira
              </h4>
              {/* Subtítulo com a cor secundária */}
              <p className="text-2xl font-light" style={{ color: '#d15d22' }}>
                Produção de mídia e eventos
              </p>
            </div>
          </div>
          
          {/* Texto descritivo com a cor terciária (branca) */}
          <p className="text-white/90 text-lg leading-relaxed mb-6">
            Meu trabalho aqui é fazer produção de conteúdo relacionados ao Projeto Ponto de Cultura Camará, na organização Camará Capoeira. Envolve a filmagem, edição e divulgação do conteúdo, e posteriormente o impulsionamento pago desses vídeos nas redes sociais.
          </p>

          {/* Link do YouTube com a cor secundária */}
          <a 
            href="https://www.youtube.com/@grupocamaracapoeira" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 mt-4 md:mt-0 transition-colors group"
            style={{ color: '#d15d22' }}
          >
            <YoutubeIcon />
            <span className="font-medium text-lg group-hover:text-white">YouTube</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 transition-opacity"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
          </a>
        </div>

        {/* Coluna de Vídeo */}
        <div className="flex items-center justify-center">
          <video
            ref={videoRef} // MODIFICAÇÃO: Adiciona a ref
            className="w-full max-w-sm h-full max-h-[600px] aspect-[9/16] object-cover rounded-lg shadow-2xl"
            style={{ border: '2px solid #d15d22' }} // Borda com cor secundária
            // MODIFICAÇÃO: autoPlay removido (será controlado pelo Observer)
            loop // Mantém o loop para tocar enquanto estiver visível
            muted // Essencial para autoplay em mobile
            playsInline // Essencial para tocar em linha no iOS
          >
            {/* NOTA: Estes caminhos de vídeo são de espaço reservado. 
              Você DEVE substituir "/public/" por caminhos reais 
              ou usar um serviço de hospedagem de vídeo.
              Usando placehold.co para vídeo não é padrão, 
              então um background estático é usado.
            */}
            <source src="/camaracapoeira_1080p.mp4" type="video/mp4" />
            <source src="/camaracapoeira_720p.mp4" type="video/mp4" />
            <source src="/camaracapoeira_480p.mp4" type="video/mp4" />
            <source src="/camaracapoeira_360p.mp4" type="video/mp4" />
            <source src="/camaracapoeira_240p.mp4" type="video/mp4" />
            <source src="/camaracapoeira_144p.mp4" type="video/mp4" />

            <div className="w-full max-w-sm h-full max-h-[600px] aspect-[9/16] bg-gray-800 flex items-center justify-center">
              <p className="text-white">Seu navegador não suporta o elemento <code>video</code>.</p>
            </div>
          </video>
        </div>
      </div>
    </section>
  );
}


// --- NOVA SEÇÃO: Esportes na TV ---
function EsportesNaTvSection() {
  return (
    // A cor de fundo desta seção será controlada pelo wrapper
    <section id="esportes-na-tv" className="w-full text-center transition-colors duration-300">
      <div className="flex flex-col items-center">
        <img
            src="/esportesnatv.png" 
            alt="Foto de perfil de Nicolas Almino"
            width="100" // Proporção 1:1
            height="100" // Proporção 1:1
            className="rounded-2xl w-full max-w-[100px] mx-auto aspect-square object-cover shadow-lg border-2 border-white/10"
          />
        <h3 className="text-4xl font-bold text-white mt-8 mb-4">
          EsportesNaTV
        </h3>
        <p className="text-xl text-gray-200 max-w-lg mx-auto leading-relaxed">
          Um guia completo para saber onde assistir seus jogos e eventos esportivos favoritos na televisão.
        </p>
        <a
          href="https://esportesnatv.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block bg-white text-[#13782a] font-bold py-3 px-8 rounded-full text-lg transition-all duration-300
                    hover:bg-gray-200 hover:shadow-lg transform hover:scale-105"
        >
          Visite-nos
        </a>
      </div>
    </section>
  );
}


/**
 * Seção "Experiência" (MODIFICADA - Sem glass-card)
 */
function ExperienceSection({ data }) {
  return (
    <section id="experience" className="w-full">
      <h3 className="text-4xl font-bold text-white mb-12 text-center">Experiência</h3>
      <div className="space-y-10">
        {data.map((job, index) => (
          <div key={index} className="p-6 border border-gray-800 rounded-lg transition-all duration-300 transform hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-900/20">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-1">
              <h4 className="text-2xl font-bold text-white mb-1">{job.title}</h4>
              <span className="text-sm text-blue-300 flex-shrink-0 md:ml-4">{job.duration}</span>
            </div>
            <span className="text-lg text-gray-300 font-medium">{job.company}</span>
            <ul className="list-disc list-inside mt-4 text-gray-300 space-y-1 pl-2">
              {job.tasks.map((task, i) => <li key={i}>{task}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Seção "Habilidades" (MODIFICADA - Sem glass-card)
 */
function SkillsSection({ data }) {
  return (
    <section id="skills" className="w-full">
      <h3 className="text-4xl font-bold text-white mb-12 text-center">Habilidades</h3>
      <div className="p-8 md:p-12 border border-gray-800 rounded-lg">
        <div className="grid md:grid-cols-3 gap-10">
          {data.map((skillCat) => (
            <div key={skillCat.category}>
              <h4 className="text-xl font-semibold text-white mb-5 border-b border-gray-700 pb-2">{skillCat.category}</h4>
              <div className="flex flex-wrap gap-2">
                {skillCat.items.map((item) => (
                  <span key={item} className="bg-gray-800 text-blue-200 text-sm font-medium px-3 py-1 rounded-full">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- COMPONENTE PRINCIPAL DA PÁGINA ---

export default function Page() {
  // Cores para as seções de stacking
  const defaultBgColor = '#0a0a0a';
  const sectionBgColor = '#0f172a'; // Um azul-escuro (slate-900)
  const featuredBgColor = '#332175';
  const esportesBgColor = '#13782a';
  

  return (
    // O fundo principal agora é simples, pois as seções o cobrirão
    <div 
      className="min-h-screen text-white selection:bg-blue-500 selection:text-white"
    >
      {/* Tag <style> para importar a fonte Story Script */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Story+Script&display=swap');
          .font-story-script {
            font-family: 'Story Script', cursive;
          }
          /* Define a cor de fundo padrão para o body, caso o JS falhe */
          body {
            background-color: ${defaultBgColor};
          }
        `}
      </style>
      
      {/* Efeitos visuais (Opcional, você pode re-adicionar se quiser)
        <ShaderBackground /> 
        <MouseGlow /> 
      */}
      
      {/* Header Fixo (z-50) */}
      <Header data={profileData} />

      {/* O layout principal foi reestruturado para o efeito de stacking.
        A Seção Hero é a base (z-10).
        As seções seguintes são 'sticky' e empilham sobre a anterior (z-20, z-30, etc.)
      */}
      <main>
        
        {/* Camada Base: Hero Section (z-10) */}
        <section 
          className="min-h-screen flex items-center justify-center relative z-10"
          style={{ backgroundColor: defaultBgColor }}
        >
          <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
            <HeroSection />
          </div>
        </section>

        {/* Container para as seções 'sticky' */}
        <div className="relative">

          {/* Seção Sobre (z-20) */}
          <section 
            className="min-h-screen flex items-center justify-center sticky top-0 z-20"
            style={{ backgroundColor: sectionBgColor }}
          >
            <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
              {/* O ScrollReveal agora usará o threshold de 0.8 (80%) */}
              <ScrollReveal>
                <AboutSection text={summary} />
              </ScrollReveal>
            </div>
          </section>

          {/* Seção Projeto Destaque (z-30) */}
          <section 
            className="min-h-screen flex items-center justify-center sticky top-0 z-30"
            style={{ backgroundColor: featuredBgColor }}
          >
            <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
              <ScrollReveal delay={100}>
                {/* O componente de vídeo agora controla seu próprio play/pause */}
                <FeaturedProjectSection />
              </ScrollReveal>
            </div>
          </section>

          {/* Seção Esportes na TV (z-40) */}
          <section 
            className="min-h-screen flex items-center justify-center sticky top-0 z-40"
            style={{ backgroundColor: esportesBgColor }}
          >
            <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
              <ScrollReveal delay={150}>
                <EsportesNaTvSection />
              </ScrollReveal>
            </div>
          </section>

          {/* Seção Experiência (z-45) */}
          <section 
            className="min-h-screen flex items-center justify-center sticky top-0 z-45"
            style={{ backgroundColor: sectionBgColor }} // Reusa a cor da seção
          >
            <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
              <ScrollReveal delay={200}> 
                <ExperienceSection data={experiences} />
              </ScrollReveal>
            </div>
          </section>

          {/* Seção Habilidades (z-46) */}
          <section 
            className="min-h-screen flex items-center justify-center sticky top-0 z-46"
            style={{ backgroundColor: defaultBgColor }} // Volta para a cor padrão
          >
            <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
              <ScrollReveal delay={300}>
                <SkillsSection data={skills} />
              </ScrollReveal>
            </div>
          </section>

        </div> 
        {/* Fim do container sticky */}

      </main>

    
    </div>
  );
}
