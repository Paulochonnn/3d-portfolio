import './styles.css';
import Experience from './Experience/Experience.js';

console.log('🚀 Démarrage du Portfolio 3D...');

// Attendre que le DOM soit chargé
window.addEventListener('DOMContentLoaded', () => {
  // Récupération du canvas
  const canvas = document.querySelector('canvas.webgl');
  
  if (!canvas) {
    console.error('❌ Canvas non trouvé !');
    return;
  }

  console.log('✅ Canvas trouvé !');
  
  // ✅ Canvas visible DÈS LE DÉBUT (avec votre pièce en petit)
  canvas.style.opacity = '1';
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.zIndex = '1'; // Sous le preloader (qui est à 9999)
  
  // Initialiser les icônes Lucide
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  // Création de l'expérience (Singleton)
  const experience = new Experience(canvas);

  console.log('✅ Experience initialisée !');
  console.log('✅ Canvas visible, pièce 3D en petit visible');
});
