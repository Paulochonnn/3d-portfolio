import EventEmitter from './EventEmitter.js';

export default class Preloader extends EventEmitter {
  constructor() {
    super();
    
    console.log('🎬 PRELOADER: Constructor appelé');
    
    this.loadingBarElement = null;
    this.loadingPercentElement = null;
    this.preloaderElement = null;
    this.minLoadingTime = 2000; // Minimum 2 secondes
    this.startTime = Date.now();
    
    //  Cacher le contenu pendant le chargement
    this.hideContent();
    
    this.createHTML();
    this.animateDots();
  }

  hideContent() {
    const intro = document.querySelector('.intro-section');
    const portfolio = document.querySelector('.portfolio-text');
    const controls = document.querySelector('.controls');
    
    if (intro) intro.style.display = 'none';
    if (portfolio) portfolio.style.display = 'none';
    if (controls) controls.style.display = 'none';
    
    console.log('✅ PRELOADER: Contenu caché');
  }

  showContent() {
    const intro = document.querySelector('.intro-section');
    const portfolio = document.querySelector('.portfolio-text');
    const controls = document.querySelector('.controls');
    
    if (intro) intro.style.display = 'block';
    if (portfolio) portfolio.style.display = 'block';
    if (controls) controls.style.display = 'flex';
    
    console.log('✅ PRELOADER: Contenu réaffiché');
  }

  createHTML() {
    console.log('📝 PRELOADER: Création du HTML...');
    
    this.preloaderElement = document.createElement('div');
    this.preloaderElement.className = 'preloader';
    this.preloaderElement.style.opacity = '1';
    this.preloaderElement.style.display = 'flex';
    
    this.preloaderElement.innerHTML = `
      <div class="preloader__wrapper">
        <div class="preloader__cube">
          <div class="cube__face cube__face--front"></div>
          <div class="cube__face cube__face--back"></div>
          <div class="cube__face cube__face--right"></div>
          <div class="cube__face cube__face--left"></div>
          <div class="cube__face cube__face--top"></div>
          <div class="cube__face cube__face--bottom"></div>
        </div>
        <div class="preloader__dots">
          <span class="dot"></span>
          <span class="dot"></span>
          <span class="dot"></span>
        </div>
      </div>
    `;
    
    document.body.appendChild(this.preloaderElement);
    
    console.log('✅ PRELOADER: HTML créé avec cube CSS');
  }

  animateDots() {
    console.log('💫 PRELOADER: Animation CSS des points active');
  }

  updateProgress(progress) {
    const percent = Math.floor(progress * 100);
    console.log(`📊 PRELOADER: ${percent}%`);
  }

  async complete() {
    const elapsedTime = Date.now() - this.startTime;
    const remainingTime = Math.max(0, this.minLoadingTime - elapsedTime);
    
    console.log(`⏱️ PRELOADER: Temps écoulé: ${elapsedTime}ms`);
    console.log(`⏱️ PRELOADER: Attente de ${remainingTime}ms...`);
    
    if (remainingTime > 0) {
      await new Promise(resolve => setTimeout(resolve, remainingTime));
    }
    
    console.log('🎉 PRELOADER: Animation de sortie');
    
    return new Promise((resolve) => {
      // Animation simple en CSS
      this.preloaderElement.style.transition = 'opacity 0.8s ease';
      this.preloaderElement.style.opacity = '0';
      
      // Trigger l'événement pendant le fondu
      setTimeout(() => {
        console.log('🚀 PRELOADER: Trigger "animationStart"');
        this.trigger('animationStart');
        
        // ✅ Réafficher le contenu
        this.showContent();
      }, 400);
      
      // Détruire après le fondu
      setTimeout(() => {
        this.destroy();
        resolve();
      }, 800);
    });
  }

  destroy() {
    if (this.preloaderElement) {
      this.preloaderElement.remove();
      console.log('🗑️ PRELOADER: Supprimé');
    }
  }
}