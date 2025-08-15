import { gsap } from 'gsap';

// Page transition animations
export const pageTransitions = {
  // Fade in from bottom
  fadeInUp: (element: HTMLElement | string, delay = 0) => {
    return gsap.fromTo(element, 
      { 
        opacity: 0, 
        y: 30,
        scale: 0.95
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 0.6,
        delay,
        ease: "power2.out"
      }
    );
  },

  // Fade in from left
  fadeInLeft: (element: HTMLElement | string, delay = 0) => {
    return gsap.fromTo(element,
      {
        opacity: 0,
        x: -50
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        delay,
        ease: "power2.out"
      }
    );
  },

  // Fade in from right
  fadeInRight: (element: HTMLElement | string, delay = 0) => {
    return gsap.fromTo(element,
      {
        opacity: 0,
        x: 50
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        delay,
        ease: "power2.out"
      }
    );
  },

  // Scale in animation
  scaleIn: (element: HTMLElement | string, delay = 0) => {
    return gsap.fromTo(element,
      {
        opacity: 0,
        scale: 0.8
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        delay,
        ease: "back.out(1.7)"
      }
    );
  }
};

// Button animations
export const buttonAnimations = {
  // Hover scale effect
  hover: (element: HTMLElement | string) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;

    el.addEventListener('mouseenter', () => {
      gsap.to(el, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
    });
  },

  // Click ripple effect
  ripple: (element: HTMLElement | string) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;

    el.addEventListener('click', (e) => {
      gsap.to(el, {
        scale: 0.95,
        duration: 0.1,
        ease: "power2.out",
        yoyo: true,
        repeat: 1
      });
    });
  },

  // Loading pulse
  loadingPulse: (element: HTMLElement | string) => {
    return gsap.to(element, {
      opacity: 0.5,
      duration: 0.8,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });
  }
};

// Form animations
export const formAnimations = {
  // Input focus animation
  inputFocus: (element: HTMLElement | string) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;

    el.addEventListener('focus', () => {
      gsap.to(el, {
        scale: 1.02,
        boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
        duration: 0.3,
        ease: "power2.out"
      });
    });

    el.addEventListener('blur', () => {
      gsap.to(el, {
        scale: 1,
        boxShadow: "0 0 0 0px rgba(59, 130, 246, 0)",
        duration: 0.3,
        ease: "power2.out"
      });
    });
  },

  // Success animation
  success: (element: HTMLElement | string) => {
    return gsap.to(element, {
      borderColor: "#10b981",
      boxShadow: "0 0 0 3px rgba(16, 185, 129, 0.1)",
      duration: 0.3,
      ease: "power2.out"
    });
  },

  // Error animation
  error: (element: HTMLElement | string) => {
    gsap.to(element, {
      borderColor: "#ef4444",
      boxShadow: "0 0 0 3px rgba(239, 68, 68, 0.1)",
      duration: 0.3,
      ease: "power2.out"
    });

    // Shake animation
    return gsap.to(element, {
      x: -5,
      duration: 0.1,
      ease: "power2.out",
      yoyo: true,
      repeat: 5
    });
  }
};

// Card animations
export const cardAnimations = {
  // Hover lift effect
  hoverLift: (element: HTMLElement | string) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;

    el.addEventListener('mouseenter', () => {
      gsap.to(el, {
        y: -5,
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
        duration: 0.3,
        ease: "power2.out"
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        y: 0,
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        duration: 0.3,
        ease: "power2.out"
      });
    });
  },

  // Stagger animation for lists
  staggerIn: (elements: NodeListOf<Element> | Element[], delay = 0.1) => {
    return gsap.fromTo(elements,
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: delay,
        ease: "power2.out"
      }
    );
  }
};

// Loading animations
export const loadingAnimations = {
  // Spinner
  spinner: (element: HTMLElement | string) => {
    return gsap.to(element, {
      rotation: 360,
      duration: 1,
      ease: "none",
      repeat: -1
    });
  },

  // Dots loading
  dots: (elements: NodeListOf<Element> | Element[]) => {
    return gsap.to(elements, {
      y: -10,
      duration: 0.5,
      ease: "power2.inOut",
      stagger: 0.1,
      yoyo: true,
      repeat: -1
    });
  },

  // Progress bar
  progressBar: (element: HTMLElement | string, progress: number) => {
    return gsap.to(element, {
      scaleX: progress / 100,
      duration: 0.5,
      ease: "power2.out"
    });
  }
};

// Utility functions
export const animationUtils = {
  // Kill all animations on an element
  killAnimations: (element: HTMLElement | string) => {
    gsap.killTweensOf(element);
  },

  // Set initial state for animations
  setInitialState: (element: HTMLElement | string, props: object) => {
    gsap.set(element, props);
  },

  // Timeline for complex sequences
  createTimeline: (options = {}) => {
    return gsap.timeline(options);
  }
};
