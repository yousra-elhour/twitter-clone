import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { pageTransitions, buttonAnimations, formAnimations, cardAnimations } from '../utils/animations';

// Hook for page enter animations
export const usePageAnimation = (animationType: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn' = 'fadeInUp') => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (elementRef.current) {
      pageTransitions[animationType](elementRef.current);
    }
  }, [animationType]);

  return elementRef;
};

// Hook for button animations
export const useButtonAnimation = (type: 'hover' | 'ripple' | 'both' = 'both') => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (buttonRef.current) {
      if (type === 'hover' || type === 'both') {
        buttonAnimations.hover(buttonRef.current);
      }
      if (type === 'ripple' || type === 'both') {
        buttonAnimations.ripple(buttonRef.current);
      }
    }
  }, [type]);

  return buttonRef;
};

// Hook for form input animations
export const useInputAnimation = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      formAnimations.inputFocus(inputRef.current);
    }
  }, []);

  const showSuccess = () => {
    if (inputRef.current) {
      formAnimations.success(inputRef.current);
    }
  };

  const showError = () => {
    if (inputRef.current) {
      formAnimations.error(inputRef.current);
    }
  };

  return { inputRef, showSuccess, showError };
};

// Hook for card hover animations
export const useCardAnimation = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      cardAnimations.hoverLift(cardRef.current);
    }
  }, []);

  return cardRef;
};

// Hook for stagger animations on lists
export const useStaggerAnimation = (delay = 0.1) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const children = containerRef.current.children;
      if (children.length > 0) {
        cardAnimations.staggerIn(Array.from(children), delay);
      }
    }
  }, [delay]);

  return containerRef;
};

// Hook for loading animations
export const useLoadingAnimation = () => {
  const loadingRef = useRef<HTMLDivElement>(null);

  const startSpinner = () => {
    if (loadingRef.current) {
      return buttonAnimations.loadingPulse(loadingRef.current);
    }
  };

  const stopSpinner = () => {
    if (loadingRef.current) {
      gsap.killTweensOf(loadingRef.current);
      gsap.set(loadingRef.current, { opacity: 1 });
    }
  };

  return { loadingRef, startSpinner, stopSpinner };
};

// Hook for timeline-based complex animations
export const useTimeline = () => {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    timelineRef.current = gsap.timeline({ paused: true });
    
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  const play = () => timelineRef.current?.play();
  const pause = () => timelineRef.current?.pause();
  const reverse = () => timelineRef.current?.reverse();
  const restart = () => timelineRef.current?.restart();

  return { timeline: timelineRef.current, play, pause, reverse, restart };
};
