// 1. MENU QUE SOME AO ROLAR
const menu = document.getElementById("menu");
const blocos = document.querySelectorAll(".aparecer");
const video = document.querySelector(".capa-video");
const capa = document.querySelector(".capa");

if (menu) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      menu.classList.add("menu-rolado");
    } else {
      menu.classList.remove("menu-rolado");
    }
  });
}

// 2. BLOCOS QUE APARECEM
if (blocos.length) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
      }
    });
  });

  blocos.forEach(function (bloco) {
    observador.observe(bloco);
  });
}

// 3. VÍDEO CONTROLADO PELO SCROLL (GSAP)
if (window.gsap && window.ScrollTrigger && video && capa) {
  gsap.registerPlugin(ScrollTrigger);

  // Garante que o vídeo não rode sozinho e prepare a opacidade
  video.pause();
  video.currentTime = 0;

  // Função para sincronizar o scroll com a duração do vídeo
  const iniciarAnimacaoVideo = function () {
    if (!video.duration) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: capa,
        start: "top top",
        end: "+=1000", // Distância de rolagem para animar o vídeo
        scrub: 0.5,     // Suavidade da resposta do scroll
        pin: true,      // Prende a capa na tela durante a rolagem
      },
    });

    // 1º: Revela o vídeo e esconde os textos da capa no início da rolagem
    tl.to(video, { opacity: 1, ease: "none" }, 0)
      .to(".capa-conteudo, .capa-barra, .capa-seta", { opacity: 0, y: -40, ease: "none" }, 0)
      
    // 2º: Faz o tempo do vídeo avançar do 0 até o final conforme desce o scroll
      .to(video, { currentTime: video.duration, ease: "none" }, 0);
  };

  // Espera os metadados do vídeo carregarem para saber a duração exata
  if (video.readyState >= 1) {
    iniciarAnimacaoVideo();
  } else {
    video.addEventListener("loadedmetadata", iniciarAnimacaoVideo);
  }
}