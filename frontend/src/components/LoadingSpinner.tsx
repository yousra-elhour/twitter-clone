import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

export const LoadingSpinner = ({ 
  size = 'md', 
  color = 'text-blue-500',
  className = '' 
}: LoadingSpinnerProps) => {
  const spinnerRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (spinnerRef.current) {
      gsap.to(spinnerRef.current, {
        rotation: 360,
        duration: 1,
        ease: "none",
        repeat: -1
      });
    }
  }, []);

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <svg
      ref={spinnerRef}
      className={`${sizeClasses[size]} ${color} ${className}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
};

interface LoadingDotsProps {
  color?: string;
  className?: string;
}

export const LoadingDots = ({ 
  color = 'bg-blue-500',
  className = ''
}: LoadingDotsProps) => {
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (dotsRef.current) {
      const dots = dotsRef.current.children;
      gsap.to(dots, {
        y: -8,
        duration: 0.6,
        ease: "power2.inOut",
        stagger: 0.1,
        yoyo: true,
        repeat: -1
      });
    }
  }, []);

  return (
    <div ref={dotsRef} className={`flex space-x-1 ${className}`}>
      <div className={`w-2 h-2 ${color} rounded-full`}></div>
      <div className={`w-2 h-2 ${color} rounded-full`}></div>
      <div className={`w-2 h-2 ${color} rounded-full`}></div>
    </div>
  );
};

interface LoadingButtonProps {
  isLoading: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export const LoadingButton = ({
  isLoading,
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button'
}: LoadingButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (buttonRef.current) {
      if (isLoading) {
        gsap.to(buttonRef.current, {
          scale: 0.98,
          duration: 0.2,
          ease: "power2.out"
        });
      } else {
        gsap.to(buttonRef.current, {
          scale: 1,
          duration: 0.2,
          ease: "power2.out"
        });
      }
    }
  }, [isLoading]);

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`relative overflow-hidden transition-all duration-300 ${
        isLoading || disabled 
          ? 'opacity-75 cursor-not-allowed' 
          : 'hover:shadow-lg transform hover:-translate-y-0.5'
      } ${className}`}
    >
      <span className={`flex items-center justify-center ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
        {children}
      </span>
      
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner size="sm" color="text-current" />
        </div>
      )}
    </button>
  );
};

interface SuccessMessageProps {
  message: string;
  show: boolean;
  onHide?: () => void;
}

export const SuccessMessage = ({ message, show, onHide }: SuccessMessageProps) => {
  const messageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messageRef.current) {
      if (show) {
        gsap.fromTo(messageRef.current,
          {
            opacity: 0,
            scale: 0.8,
            y: 20
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.5,
            ease: "back.out(1.7)"
          }
        );

        // Auto hide after 3 seconds
        const timer = setTimeout(() => {
          if (onHide) onHide();
        }, 3000);

        return () => clearTimeout(timer);
      } else {
        gsap.to(messageRef.current, {
          opacity: 0,
          scale: 0.8,
          y: -20,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    }
  }, [show, onHide]);

  if (!show) return null;

  return (
    <div
      ref={messageRef}
      className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2"
    >
      <span className="text-lg">✅</span>
      <span className="font-medium">{message}</span>
    </div>
  );
};
