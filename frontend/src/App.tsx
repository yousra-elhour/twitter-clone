import { BrowserRouter as Router, Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import ReactPlayer from 'react-player';
import { 
  Twitter, 
  Eye, 
  EyeOff, 
  Home, 
  Search, 
  Bell, 
  Bookmark, 
  User, 
  Settings, 
  LogOut, 
  Heart, 
  MessageCircle, 
  Repeat2, 
  Share,
  ImageIcon,
  Smile,
  Calendar,
  ArrowLeft,
  CheckCircle,
  TrendingUp,
  Edit3,
  Sparkles,
  Zap,
  Globe,
  Star,
  Plus,
  X,
  BarChart3,
  Hash,
  UserPlus,
  MapPin,
  Link as LinkIcon,
  CalendarDays
} from 'lucide-react';
import './services/api'; // Force API service initialization
import { apiService } from './services/api';

// Add debugging console log
console.log('🎯 App.tsx loaded - Frontend is running!');
console.log('📍 Current URL:', window.location.href);
console.log('🔗 API URL from env:', import.meta.env.VITE_API_URL);

// Validation schemas
const validateEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validateUsername = (username: string) => {
  return /^[a-zA-Z0-9_]{3,20}$/.test(username);
};

const validatePassword = (password: string) => {
  return password.length >= 8 && password.length <= 100;
};

const validateDisplayName = (name: string) => {
  return name.length >= 1 && name.length <= 50;
};

// Enhanced Landing Page with GSAP animations
function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Initial setup
    gsap.set([logoRef.current, titleRef.current, subtitleRef.current, buttonsRef.current], {
      opacity: 0,
      y: 50,
    });

    // Animate in sequence
    tl.to(containerRef.current, { 
      background: 'linear-gradient(135deg, #1a1a1a 0%, #0d1117 50%, #000 100%)',
      duration: 1 
    })
    .to(logoRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" })
    .to(titleRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.4")
    .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
    .to(buttonsRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.4");

    // Floating animation for logo
    gsap.to(logoRef.current, {
      y: "+=10",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut"
    });

  }, []);

  return (
    <div ref={containerRef} className="min-h-screen text-white flex relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-purple-500 rounded-full animate-ping"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-green-500 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 right-20 w-1 h-1 bg-yellow-500 rounded-full animate-pulse"></div>
      </div>

      {/* Left Side - Enhanced Logo */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 items-center justify-center relative">
        <div className="absolute inset-0 bg-black/20"></div>
        <div ref={logoRef} className="relative z-10 flex flex-col items-center">
          <div className="relative">
            <Twitter size={300} className="text-white filter drop-shadow-2xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-30 blur-xl"></div>
          </div>
          <div className="mt-8 text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Connect • Share • Discover
            </h3>
          </div>
        </div>
      </div>
      
      {/* Right Side - Enhanced Content */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <div className="max-w-md w-full relative z-10">
          <div className="mb-12">
            <div ref={logoRef} className="lg:hidden mb-8 text-center">
              <Twitter size={60} className="text-blue-500 mx-auto" />
            </div>
            
            <div ref={titleRef}>
              <h1 className="text-7xl font-black mb-8 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent leading-tight">
                Happening now
          </h1> 
        </div>
        
            <div ref={subtitleRef}>
              <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <Sparkles className="text-yellow-400" size={32} />
                Join today.
              </h2>
            </div>
        </div>
        
          <div ref={buttonsRef} className="space-y-6">
          <a 
            href="/register" 
              className="group block w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-4 px-8 rounded-full font-bold text-center hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <UserPlus size={20} />
                Create account
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </a>
            
            <div className="text-xs text-gray-400 text-center">
              By signing up, you agree to the Terms of Service and Privacy Policy.
        </div>
        
            <div className="pt-6">
              <p className="text-lg font-bold mb-6">Already have an account?</p>
              <a 
                href="/login" 
                className="group block w-full border-2 border-gray-600 text-blue-400 py-4 px-8 rounded-full font-bold text-center hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 transform hover:scale-105 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <LogOut className="rotate-180" size={20} />
                  Sign in
                </span>
          </a>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Login Page with animations
function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const { login } = useAuthStore();
  
  const formRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(formRef.current, 
      { opacity: 0, y: 50, scale: 0.9 }, 
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
    );
    
    gsap.fromTo(logoRef.current, 
      { opacity: 0, rotate: -180 }, 
      { opacity: 1, rotate: 0, duration: 1, ease: "elastic.out(1, 0.5)" }
    );
  }, []);

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!identifier.trim()) {
      newErrors.identifier = 'Email or username is required';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});

    console.log('🔐 Login attempt with data:', { identifier, password: '***' });

    try {
      const response = await apiService.post('/api/auth/login', {
        identifier,
        password
      });
      
      console.log('✅ Login successful:', response);
      
      // Success animation
      gsap.to(formRef.current, {
        scale: 1.05,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
        onComplete: () => {
          login(response.user, response.token);
          window.location.href = '/home';
        }
      });
      
    } catch (err: any) {
      console.error('❌ Login failed:', err);
      setErrors({ general: err.message || 'Login failed' });
      
      // Error shake animation
      gsap.to(formRef.current, {
        x: [-10, 10, -10, 10, 0],
        duration: 0.5,
        ease: "power2.inOut"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div ref={formRef} className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <div ref={logoRef}>
            <Twitter size={50} className="text-blue-400 mx-auto mb-8 filter drop-shadow-lg" />
          </div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Welcome back
          </h1>
          <p className="text-gray-400 mt-2">Sign in to continue your journey</p>
        </div>
        
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            {errors.general && (
              <div className="bg-red-900/30 border border-red-500/50 text-red-300 p-4 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  {errors.general}
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Email or Username</label>
            <input 
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your email or username"
                className={`w-full bg-gray-800/50 border-2 ${
                  errors.identifier ? 'border-red-500' : 'border-gray-600'
                } rounded-xl p-4 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:bg-gray-800/70 transition-all duration-300`}
              />
              {errors.identifier && (
                <p className="text-red-400 text-sm flex items-center gap-1">
                  <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                  {errors.identifier}
                </p>
              )}
          </div>
          
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Password</label>
              <div className="relative">
            <input 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password" 
                  className={`w-full bg-gray-800/50 border-2 ${
                    errors.password ? 'border-red-500' : 'border-gray-600'
                  } rounded-xl p-4 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:bg-gray-800/70 transition-all duration-300 pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm flex items-center gap-1">
                  <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                  {errors.password}
                </p>
              )}
          </div>
          
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-4 rounded-xl font-bold hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-blue-500/25"
            >
              <span className="flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Signing in...
                  </>
                ) : (
                  <>
                    <Zap size={20} />
                    Sign in
                  </>
                )}
              </span>
            </button>
        </form>
        </div>
        
        <div className="text-center mt-8 space-y-4">
          <p className="text-gray-400">
            Don't have an account?{' '}
            <a href="/register" className="text-blue-400 hover:text-blue-300 font-medium hover:underline transition-all">
              Sign up
            </a>
          </p>
          <a href="/" className="text-gray-500 hover:text-gray-300 inline-flex items-center gap-2 transition-all">
            <ArrowLeft size={16} />
            Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

// Enhanced Register Page with animations
function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    displayName: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const { login } = useAuthStore();
  
  const formRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(formRef.current, 
      { opacity: 0, y: 50, scale: 0.9 }, 
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
    );
  }, []);

  // Calculate form completion progress
  const completedFields = Object.values(formData).filter(value => value.trim() !== '').length;
  const progress = (completedFields / 4) * 100;

  useEffect(() => {
    gsap.to(progressRef.current, {
      width: `${progress}%`,
      duration: 0.3,
      ease: "power2.out"
    });
  }, [progress]);

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (!validateUsername(formData.username)) {
      newErrors.username = 'Username must be 3-20 characters, letters/numbers/underscores only';
    }
    
    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    } else if (!validateDisplayName(formData.displayName)) {
      newErrors.displayName = 'Display name must be 1-50 characters';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be 8-100 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});

    console.log('📝 Register attempt with data:', { ...formData, password: '***' });

    try {
      const response = await apiService.post('/api/auth/register', formData);
      
      console.log('✅ Registration successful:', response);
      
      // Success animation
      gsap.to(formRef.current, {
        scale: 1.05,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
        onComplete: () => {
          login(response.user, response.token);
          window.location.href = '/home';
        }
      });
      
    } catch (err: any) {
      console.error('❌ Registration failed:', err);
      setErrors({ general: err.message || 'Registration failed' });
      
      // Error shake animation
      gsap.to(formRef.current, {
        x: [-10, 10, -10, 10, 0],
        duration: 0.5,
        ease: "power2.inOut"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-black to-emerald-900 text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div ref={formRef} className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Twitter size={50} className="text-green-400 mx-auto mb-6 filter drop-shadow-lg" />
          <h1 className="text-4xl font-black bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">
            Join the conversation
          </h1>
          <p className="text-gray-400 mt-2">Create your account and start sharing</p>
        </div>
        
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Account Setup</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              ref={progressRef}
              className="h-2 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-300"
              style={{ width: '0%' }}
            ></div>
          </div>
        </div>
        
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
          <form onSubmit={handleRegister} className="space-y-5">
            {errors.general && (
              <div className="bg-red-900/30 border border-red-500/50 text-red-300 p-4 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  {errors.general}
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-1 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Display Name</label>
            <input 
              type="text" 
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
              placeholder="Your full name" 
                  className={`w-full bg-gray-800/50 border-2 ${
                    errors.displayName ? 'border-red-500' : 'border-gray-600'
                  } rounded-xl p-4 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none focus:bg-gray-800/70 transition-all duration-300`}
                />
                {errors.displayName && (
                  <p className="text-red-400 text-sm flex items-center gap-1">
                    <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                    {errors.displayName}
                  </p>
                )}
          </div>
          
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Username</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">@</span>
            <input 
              type="text" 
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="yourusername"
                    className={`w-full bg-gray-800/50 border-2 ${
                      errors.username ? 'border-red-500' : 'border-gray-600'
                    } rounded-xl p-4 pl-8 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none focus:bg-gray-800/70 transition-all duration-300`}
                  />
                </div>
                {errors.username && (
                  <p className="text-red-400 text-sm flex items-center gap-1">
                    <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                    {errors.username}
                  </p>
                )}
          </div>
          
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Email</label>
            <input 
              type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
              placeholder="your@email.com" 
                  className={`w-full bg-gray-800/50 border-2 ${
                    errors.email ? 'border-red-500' : 'border-gray-600'
                  } rounded-xl p-4 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none focus:bg-gray-800/70 transition-all duration-300`}
                />
                {errors.email && (
                  <p className="text-red-400 text-sm flex items-center gap-1">
                    <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                    {errors.email}
                  </p>
                )}
          </div>
          
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Password</label>
                <div className="relative">
            <input 
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
              placeholder="Create a strong password" 
                    className={`w-full bg-gray-800/50 border-2 ${
                      errors.password ? 'border-red-500' : 'border-gray-600'
                    } rounded-xl p-4 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none focus:bg-gray-800/70 transition-all duration-300 pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-sm flex items-center gap-1">
                    <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                    {errors.password}
                  </p>
                )}
              </div>
          </div>
          
            <button
              type="submit"
              disabled={isLoading || progress < 100}
              className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-xl font-bold hover:from-green-500 hover:to-green-400 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-green-500/25"
            >
              <span className="flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Creating account...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Create account
                  </>
                )}
              </span>
            </button>
        </form>
        </div>
        
        <div className="text-center mt-8 space-y-4">
          <p className="text-gray-400">
            Already have an account?{' '}
            <a href="/login" className="text-green-400 hover:text-green-300 font-medium hover:underline transition-all">
              Sign in
            </a>
          </p>
          <a href="/" className="text-gray-500 hover:text-gray-300 inline-flex items-center gap-2 transition-all">
            <ArrowLeft size={16} />
            Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

// Enhanced Tweet Composer with polls and image upload
function TweetComposer({ onTweetCreated }: { onTweetCreated?: () => void }) {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [showPoll, setShowPoll] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [pollDuration, setPollDuration] = useState('1');
  const { user } = useAuthStore();
  const maxLength = 280;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedImages(prev => [...prev, ...files].slice(0, 4)); // Max 4 images
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim() || content.length > maxLength) return;
    
    setIsLoading(true);
    
    try {
      const tweetData: any = { content: content.trim() };
      
      // Add poll data if poll is active
      if (showPoll && pollOptions.filter(opt => opt.trim()).length >= 2) {
        tweetData.poll = {
          options: pollOptions.filter(opt => opt.trim()),
          expiresAt: new Date(Date.now() + parseInt(pollDuration) * 24 * 60 * 60 * 1000).toISOString()
        };
      }
      
      // Handle image upload if images are selected
      if (selectedImages.length > 0) {
        const formData = new FormData();
        formData.append('content', content.trim());
        selectedImages.forEach((image) => {
          formData.append('media', image);
        });
        
        if (tweetData.poll) {
          formData.append('poll', JSON.stringify(tweetData.poll));
        }
        
        await apiService.uploadFile('/api/tweets/upload', formData);
      } else {
        await apiService.post('/api/tweets', tweetData);
      }
      
      // Reset form
      setContent('');
      setSelectedImages([]);
      setShowPoll(false);
      setPollOptions(['', '']);
      
      // Success animation
      gsap.to(composerRef.current, {
        scale: 1.02,
        duration: 0.15,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut"
      });
      
      onTweetCreated?.();
    } catch (err) {
      console.error('❌ Tweet creation failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const addPollOption = () => {
    if (pollOptions.length < 4) {
      setPollOptions([...pollOptions, '']);
    }
  };

  const removePollOption = (index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index));
    }
  };

  const updatePollOption = (index: number, value: string) => {
    const newOptions = [...pollOptions];
    newOptions[index] = value;
    setPollOptions(newOptions);
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [content]);

  const remainingChars = maxLength - content.length;
  const isOverLimit = remainingChars < 0;
  const isNearLimit = remainingChars <= 20;

  return (
    <div ref={composerRef} className={`border-b border-gray-800 lg:p-6 md:p-4 sm:p-3 transition-all duration-300 ${
      isFocused ? 'bg-gray-950/30' : 'bg-transparent'
    }`}>
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center relative group cursor-pointer">
              <User size={24} className="text-white" />
              <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
          
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="What's happening?!"
              className="w-full bg-transparent text-xl text-white placeholder-gray-500 resize-none focus:outline-none min-h-[60px] leading-relaxed"
              maxLength={maxLength}
            />
            
            <div className={`flex items-center justify-between mt-4 transition-all duration-300 ${
              isFocused || content ? 'opacity-100' : 'opacity-60'
            }`}>
              <div className="flex space-x-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={handleImageSelect}
                  className="hidden"
                />
                
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="hover:bg-blue-500/10 p-2 rounded-full transition-all duration-200 group"
                  title="Add photos or videos"
                >
                  <ImageIcon size={20} className="text-blue-500 group-hover:scale-110 transition-transform" />
                </button>
                
                <button 
                  type="button"
                  onClick={() => setShowPoll(!showPoll)}
                  className={`hover:bg-yellow-500/10 p-2 rounded-full transition-all duration-200 group ${
                    showPoll ? 'bg-yellow-500/20' : ''
                  }`}
                  title="Create poll"
                >
                  <BarChart3 size={20} className="text-yellow-500 group-hover:scale-110 transition-transform" />
                </button>
                
                <button 
                  type="button"
                  className="hover:bg-green-500/10 p-2 rounded-full transition-all duration-200 group"
                  title="Add emoji"
                >
                  <Smile size={20} className="text-green-500 group-hover:scale-110 transition-transform" />
                </button>
                
                <button 
                  type="button"
                  className="hover:bg-purple-500/10 p-2 rounded-full transition-all duration-200 group"
                  title="Schedule post"
                >
                  <Calendar size={20} className="text-purple-500 group-hover:scale-110 transition-transform" />
                </button>
              </div>
              
              <div className="flex items-center space-x-4">
                {content && (
                  <div className="flex items-center space-x-2">
                    <div className="relative w-8 h-8">
                      <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 24 24">
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          className="text-gray-700"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray={`${(content.length / maxLength) * 62.8} 62.8`}
                          className={`transition-all duration-300 ${
                            isOverLimit ? 'text-red-500' : isNearLimit ? 'text-yellow-500' : 'text-blue-500'
                          }`}
                        />
                      </svg>
                    </div>
                    <span className={`text-sm font-medium ${
                      isOverLimit ? 'text-red-500' : isNearLimit ? 'text-yellow-500' : 'text-gray-400'
                    }`}>
                      {remainingChars}
                    </span>
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={!content.trim() || isOverLimit || isLoading}
                  className="bg-blue-500 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:hover:scale-100 shadow-lg hover:shadow-blue-500/25"
                >
                  <span className="flex items-center gap-2">
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Posting
                      </>
                    ) : (
                      <>
                        <Edit3 size={16} />
                        Post
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>
            
            {/* Media Preview */}
            {selectedImages.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                {selectedImages.map((file, index) => (
                  <div key={index} className="relative group">
                    {file.type.startsWith('image/') ? (
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-32 object-cover rounded-xl border border-gray-700"
                      />
                    ) : file.type.startsWith('video/') ? (
                      <video
                        src={URL.createObjectURL(file)}
                        className="w-full h-32 object-cover rounded-xl border border-gray-700"
                        muted
                        controls={false}
                        onMouseEnter={(e) => e.currentTarget.play()}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                      >
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded-xl">
                          <div className="text-white text-xs bg-black/70 px-2 py-1 rounded">
                            Video
                          </div>
                        </div>
                      </video>
                    ) : (
                      <div className="w-full h-32 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Unsupported file</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-black/70 hover:bg-black/90 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Poll Creation */}
            {showPoll && (
              <div className="mt-4 p-4 border border-gray-700 rounded-xl bg-gray-900/30">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-white">Create a poll</h4>
                  <button
                    type="button"
                    onClick={() => setShowPoll(false)}
                    className="text-gray-500 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>
                
                <div className="space-y-2">
                  {pollOptions.map((option, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => updatePollOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                        className="flex-1 bg-gray-800 border border-gray-600 rounded-lg p-2 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                      />
                      {pollOptions.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removePollOption(index)}
                          className="text-gray-500 hover:text-red-400"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between mt-3">
                  <button
                    type="button"
                    onClick={addPollOption}
                    disabled={pollOptions.length >= 4}
                    className="text-blue-400 hover:text-blue-300 text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                  >
                    <Plus size={14} />
                    Add option
                  </button>
                  
                  <select
                    value={pollDuration}
                    onChange={(e) => setPollDuration(e.target.value)}
                    className="bg-gray-800 border border-gray-600 rounded-lg p-1 text-white text-sm focus:border-blue-500 focus:outline-none"
                  >
                    <option value="1">1 day</option>
                    <option value="3">3 days</option>
                    <option value="7">1 week</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

// Enhanced Tweet Card with animations
function TweetCard({ tweet }: { tweet: any }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isRetweeted, setIsRetweeted] = useState(false);
  const [likesCount, setLikesCount] = useState(tweet.likesCount || 0);
  const [retweetsCount, setRetweetsCount] = useState(tweet.retweetsCount || 0);
  const cardRef = useRef<HTMLDivElement>(null);
  const likeRef = useRef<HTMLDivElement>(null);
  const retweetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current, 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
    );
  }, []);

  const handleLike = async () => {
    try {
      await apiService.post(`/api/tweets/${tweet.id}/like`, {});
      setIsLiked(!isLiked);
      setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
      
      // Like animation
      gsap.to(likeRef.current, {
        scale: [1, 1.3, 1],
        duration: 0.3,
        ease: "power2.out"
      });
    } catch (err) {
      console.error('Like failed:', err);
    }
  };

  const handleRetweet = async () => {
    try {
      await apiService.post(`/api/tweets/${tweet.id}/retweet`, {});
      setIsRetweeted(!isRetweeted);
      setRetweetsCount(prev => isRetweeted ? prev - 1 : prev + 1);
      
      // Retweet animation
      gsap.to(retweetRef.current, {
        rotation: 360,
        duration: 0.6,
        ease: "power2.out"
      });
    } catch (err) {
      console.error('Retweet failed:', err);
    }
  };

  const handlePollVote = async (pollId: string, optionId: number) => {
    try {
      await apiService.post(`/api/polls/${pollId}/vote`, { optionId });
      // Refresh the page to show updated poll results
      window.location.reload();
    } catch (err) {
      console.error('Poll vote failed:', err);
    }
  };

  return (
    <div 
      ref={cardRef}
      className="border-b border-gray-800 lg:p-6 md:p-4 sm:p-3 hover:bg-gray-950/30 cursor-pointer transition-all duration-300 group"
    >
      <div className="flex space-x-3">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-200">
            <User size={24} className="text-white" />
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-bold text-white truncate hover:underline">
              {tweet.author?.displayName}
            </h3>
            {tweet.author?.isVerified && (
              <CheckCircle size={16} className="text-blue-500 flex-shrink-0" />
            )}
            <span className="text-gray-500 truncate">@{tweet.author?.username}</span>
            <span className="text-gray-500 flex-shrink-0">·</span>
            <span className="text-gray-500 flex-shrink-0 hover:underline">
              {new Date(tweet.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          <div className="text-white mb-4 leading-relaxed break-words">
            {tweet.content.split(/(\s+)/).map((word: string, index: number) => {
              if (word.startsWith('#')) {
                return (
                  <span key={index} className="text-blue-400 hover:underline cursor-pointer">
                    {word}
                  </span>
                );
              } else if (word.startsWith('@')) {
                return (
                  <span key={index} className="text-blue-400 hover:underline cursor-pointer">
                    {word}
                  </span>
                );
              }
              return <span key={index}>{word}</span>;
            })}
          </div>

          {/* Media Display */}
          {(tweet.images?.length > 0 || tweet.videos?.length > 0) && (
            <div className="mb-4">
              <div className={`grid gap-2 ${
                (tweet.images?.length || 0) + (tweet.videos?.length || 0) === 1 ? 'grid-cols-1' :
                (tweet.images?.length || 0) + (tweet.videos?.length || 0) === 2 ? 'grid-cols-2' :
                'grid-cols-2'
              }`}>
                {/* Display Images */}
                {tweet.images?.map((imageUrl: string, index: number) => (
                  <div key={`image-${index}`} className="relative group cursor-pointer">
                    <img
                      src={imageUrl}
                      alt={`Tweet image ${index + 1}`}
                      className="w-full h-64 object-cover rounded-xl border border-gray-700 hover:opacity-90 transition-opacity"
                      onClick={() => {
                        // Open image in modal/lightbox
                        window.open(imageUrl, '_blank');
                      }}
                    />
                  </div>
                ))}
                
                {/* Display Videos */}
                {tweet.videos?.map((videoUrl: string, index: number) => (
                  <div key={`video-${index}`} className="relative group">
                    <div className="rounded-xl overflow-hidden border border-gray-700">
                      <ReactPlayer
                        url={videoUrl}
                        width="100%"
                        height="256px"
                        controls={true}
                        light={false}
                        config={{
                          file: {
                            attributes: {
                              controlsList: 'nodownload',
                            },
                          },
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Poll Display */}
          {tweet.poll && (
            <div className="mb-4 border border-gray-700 rounded-xl p-4 bg-gray-900/30">
              <div className="space-y-3">
                {tweet.poll.options.map((option: string, index: number) => {
                  const votes = tweet.poll.votes?.filter((vote: any) => vote.optionId === index).length || 0;
                  const totalVotes = tweet.poll.votes?.length || 0;
                  const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
                  const userVoted = tweet.poll.votes?.some((vote: any) => vote.userId === tweet.author.id && vote.optionId === index);

                  return (
                    <button
                      key={index}
                      className={`w-full text-left p-3 rounded-lg border transition-all relative overflow-hidden ${
                        userVoted 
                          ? 'border-blue-500 bg-blue-500/10' 
                          : 'border-gray-600 hover:border-gray-500 hover:bg-gray-800/50'
                      }`}
                      onClick={() => handlePollVote(tweet.poll.id, index)}
                    >
                      <div 
                        className="absolute inset-0 bg-blue-500/20 transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                      <div className="relative flex justify-between items-center">
                        <span className="text-white">{option}</span>
                        <span className="text-gray-400 text-sm">{percentage}%</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              
              <div className="mt-3 text-gray-500 text-sm flex justify-between items-center">
                <span>{tweet.poll.votes?.length || 0} votes</span>
                {tweet.poll.expiresAt && (
                  <span>
                    Ends {new Date(tweet.poll.expiresAt).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between max-w-md">
            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 group/btn transition-colors">
              <div className="p-2 rounded-full group-hover/btn:bg-blue-900/20 transition-all">
                <MessageCircle size={18} />
              </div>
              <span className="text-sm">{tweet.commentsCount || 0}</span>
            </button>
            
            <button
              onClick={handleRetweet}
              className={`flex items-center space-x-2 group/btn transition-colors ${
                isRetweeted ? 'text-green-500' : 'text-gray-500 hover:text-green-500'
              }`}
            >
              <div ref={retweetRef} className="p-2 rounded-full group-hover/btn:bg-green-900/20 transition-all">
                <Repeat2 size={18} />
              </div>
              <span className="text-sm">{retweetsCount}</span>
            </button>
            
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 group/btn transition-colors ${
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
              }`}
            >
              <div ref={likeRef} className="p-2 rounded-full group-hover/btn:bg-red-900/20 transition-all">
                <Heart size={18} className={isLiked ? 'fill-current' : ''} />
              </div>
              <span className="text-sm">{likesCount}</span>
            </button>
            
            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 group/btn transition-colors">
              <div className="p-2 rounded-full group-hover/btn:bg-blue-900/20 transition-all">
                <Share size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Profile Page Component
// Edit Profile Modal Component
function EditProfileModal({ user, isOpen, onClose, onSave }: { 
  user: any; 
  isOpen: boolean; 
  onClose: () => void; 
  onSave: (data: any) => void; 
}) {
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    bio: user?.bio || '',
    location: user?.location || '',
    website: user?.website || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl w-full max-w-lg border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">Edit Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-white font-medium mb-2">Display Name</label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
              placeholder="Your display name"
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={3}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none resize-none"
              placeholder="Tell people about yourself"
              maxLength={160}
            />
            <div className="text-right text-gray-500 text-sm mt-1">
              {formData.bio.length}/160
            </div>
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
              placeholder="Where are you?"
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Website</label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
              placeholder="https://yourwebsite.com"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-600 text-white rounded-full font-medium hover:bg-gray-800 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-all"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser, setUser: setCurrentUser } = useAuthStore();
  const [user, setUser] = useState<any>(null);
  const [tweets, setTweets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadUserProfile();
  }, [username]);

  const loadUserProfile = async () => {
    try {
      setIsLoading(true);
      const userResponse = await apiService.get(`/api/users/${username}`);
      setUser(userResponse);
      
      // Load user's tweets
      const tweetsResponse = await apiService.get(`/api/users/${username}/tweets`);
      setTweets(tweetsResponse.tweets || []);
      
      // Check if following
      if (currentUser && userResponse.id !== currentUser.id) {
        const followStatus = await apiService.get(`/api/users/${userResponse.id}/follow-status`);
        setIsFollowing(followStatus.isFollowing);
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await apiService.delete(`/api/users/${user.id}/follow`);
      } else {
        await apiService.post(`/api/users/${user.id}/follow`, {});
      }
      setIsFollowing(!isFollowing);
    } catch (err) {
      console.error('Follow action failed:', err);
    }
  };

  const handleSaveProfile = async (profileData: any) => {
    try {
      const response = await apiService.put('/api/users/profile', profileData);
      setUser(response.user);
      
      // Update current user in store if editing own profile
      if (currentUser?.id === user.id) {
        setCurrentUser(response.user);
      }
      
      setShowEditModal(false);
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-black min-h-screen text-white">
        <Sidebar />
        <div className="ml-64 max-w-2xl mx-auto border-x border-gray-800 min-h-screen p-8 text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-black min-h-screen text-white">
        <Sidebar />
        <div className="ml-64 max-w-2xl mx-auto border-x border-gray-800 min-h-screen p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">User not found</h2>
          <button 
            onClick={() => navigate('/home')}
            className="text-blue-400 hover:underline"
          >
            Go back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white">
      <Sidebar />
      <div className="ml-64 max-w-2xl mx-auto border-x border-gray-800 min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-black/80 backdrop-blur-xl border-b border-gray-800 p-4 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-900 rounded-full transition-all"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold">{user.displayName}</h1>
              <p className="text-gray-500 text-sm">{tweets.length} posts</p>
            </div>
          </div>
        </div>

        {/* Profile Header */}
        <div className="relative">
          {/* Banner */}
          <div className="h-48 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
          
          {/* Profile Info */}
          <div className="px-4 pb-4">
            <div className="flex justify-between items-start -mt-16 mb-4">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-black flex items-center justify-center">
                <User size={48} className="text-white" />
              </div>
              
              <div className="mt-16">
                {currentUser?.id === user.id ? (
                  <button
                    onClick={() => setShowEditModal(true)}
                    className="px-6 py-2 border border-gray-600 text-white rounded-full font-medium hover:bg-gray-900 transition-all"
                  >
                    Edit profile
                  </button>
                ) : (
                  <button
                    onClick={handleFollow}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${
                      isFollowing 
                        ? 'bg-gray-800 text-white hover:bg-red-600 hover:text-white' 
                        : 'bg-white text-black hover:bg-gray-200'
                    }`}
                  >
                    {isFollowing ? 'Unfollow' : 'Follow'}
                  </button>
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">{user.displayName}</h2>
                {user.isVerified && <CheckCircle size={20} className="text-blue-500" />}
              </div>
              <p className="text-gray-500">@{user.username}</p>
              
              {user.bio && (
                <p className="text-white leading-relaxed">{user.bio}</p>
              )}
              
              <div className="flex items-center gap-4 text-gray-500 text-sm">
                {user.location && (
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.website && (
                  <div className="flex items-center gap-1">
                    <LinkIcon size={16} />
                    <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                      {user.website}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <CalendarDays size={16} />
                  <span>Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white">{user._count?.following || 0}</span>
                  <span className="text-gray-500">Following</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white">{user._count?.followers || 0}</span>
                  <span className="text-gray-500">Followers</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tweets */}
        <div className="border-t border-gray-800">
          {tweets.length > 0 ? (
            tweets.map((tweet) => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))
          ) : (
            <div className="p-12 text-center">
              <User size={64} className="mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">No posts yet</h3>
              <p className="text-gray-500">
                {currentUser?.id === user.id 
                  ? "Start sharing your thoughts with the world!" 
                  : `@${user.username} hasn't posted anything yet.`
                }
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal 
        user={user}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
}

// Enhanced Sidebar with animations
function Sidebar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(sidebarRef.current, 
      { x: -100, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
    );
  }, []);

  const menuItems = [
    { icon: Home, label: 'Home', color: 'blue', path: '/home' },
    { icon: Hash, label: 'Explore', color: 'purple', path: '/explore' },
    { icon: Bell, label: 'Notifications', color: 'yellow', path: '/notifications' },
    { icon: Bookmark, label: 'Bookmarks', color: 'orange', path: '/bookmarks' },
    { icon: User, label: 'Profile', color: 'pink', path: `/profile/${user?.username}` },
    { icon: Settings, label: 'Settings', color: 'gray', path: '/settings' },
  ];

  return (
    <div 
      ref={sidebarRef}
      className="w-64 h-screen fixed left-0 top-0 bg-black/90 backdrop-blur-xl border-r border-gray-800 p-4 z-50 flex flex-col
                 lg:w-64 md:w-20 sm:w-16 
                 lg:block md:block sm:hidden xs:hidden"
    >
        <div className="mb-8">
        <div className="p-3 hover:bg-gray-900 rounded-full w-fit transition-all cursor-pointer group">
          <Twitter size={32} className="text-white group-hover:scale-110 transition-transform" />
        </div>
        </div>
        
      <nav className="space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex items-center space-x-4 w-full p-3 rounded-full hover:bg-gray-900/50 transition-all duration-200 group ${
              window.location.pathname === item.path ? 'font-bold bg-gray-900/30' : ''
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`p-1 rounded-full group-hover:bg-${item.color}-500/20 transition-all`}>
              <item.icon size={24} className={`text-white group-hover:text-${item.color}-400`} />
            </div>
            <span className="text-white text-xl group-hover:translate-x-1 transition-transform lg:block md:hidden sm:hidden">
              {item.label}
            </span>
          </button>
        ))}
      </nav>
      
      <button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-full font-bold hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 mt-8 shadow-lg hover:shadow-blue-500/25">
        <span className="flex items-center justify-center gap-2">
          <Edit3 size={20} />
          <span className="lg:block md:hidden sm:hidden">Post</span>
        </span>
      </button>
      
      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-center justify-between p-3 hover:bg-gray-900/50 rounded-xl cursor-pointer group transition-all">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
              <User size={20} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-white font-bold truncate">{user?.displayName}</p>
              <p className="text-gray-500 text-sm truncate">@{user?.username}</p>
          </div>
          </div>
          <button
            onClick={logout}
            className="text-gray-500 hover:text-red-400 p-1 rounded-full hover:bg-red-900/20 transition-all"
            title="Sign out"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Enhanced HomePage with user profile management
function HomePage() {
  const { user: currentUser } = useAuthStore();
  const navigate = useNavigate();
  const [tweets, setTweets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);
  const { user } = useAuthStore();

  const loadTweets = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.get('/api/tweets/feed?page=1&limit=20&type=latest');
      setTweets(response.tweets || []);
      
      // Stagger animation for tweets
      if (response.tweets?.length > 0) {
        gsap.fromTo('.tweet-card', 
          { opacity: 0, y: 30 }, 
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.5, 
            stagger: 0.1,
            ease: "power2.out" 
          }
        );
      }
    } catch (err) {
      console.error('Failed to load tweets:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTweets();
  }, []);

  return (
    <div className="bg-black min-h-screen text-white">
      <Sidebar />
      
      <div className="lg:ml-64 md:ml-20 sm:ml-0 max-w-2xl mx-auto border-x border-gray-800 min-h-screen relative
                      lg:max-w-2xl md:max-w-full sm:max-w-full
                      lg:mx-auto md:mx-0 sm:mx-0">
        {/* Header */}
        <div className="sticky top-0 bg-black/80 backdrop-blur-xl border-b border-gray-800 p-4 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="lg:hidden md:hidden sm:block p-2 hover:bg-gray-900 rounded-full transition-all">
                <User size={20} className="text-white" />
              </button>
              <h1 className="text-xl font-bold">Home</h1>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-900 rounded-full transition-all">
                <TrendingUp size={20} className="text-gray-400" />
              </button>
              <button 
                onClick={() => setShowProfileModal(true)}
                className="p-2 hover:bg-gray-900 rounded-full transition-all"
              >
                <Settings size={20} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Tweet Composer */}
        <TweetComposer onTweetCreated={loadTweets} />
        
        {/* Feed - Make it scrollable */}
        <div ref={feedRef} className="pb-20">
          {isLoading ? (
            <div className="p-12 text-center">
              <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500">Loading your feed...</p>
            </div>
          ) : tweets.length > 0 ? (
            tweets.map((tweet, index) => (
              <div key={tweet.id} className="tweet-card">
                <TweetCard tweet={tweet} />
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <div className="mb-6">
                <Twitter size={80} className="mx-auto text-gray-600 mb-4" />
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-4"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Welcome to X!
              </h3>
              <p className="text-gray-400 mb-6 max-w-sm mx-auto leading-relaxed">
                This is where you'll see posts from people you follow. Start by creating your first post or exploring trending topics.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button className="px-6 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-all transform hover:scale-105">
                  Explore trending
                </button>
                <button className="px-6 py-3 border border-gray-600 text-gray-300 rounded-full font-medium hover:border-gray-500 hover:bg-gray-900/50 transition-all">
                  Find people to follow
                </button>
            </div>
            </div>
          )}
          </div>
        </div>
        
      {/* Clean Right Sidebar - PWA & Features Info */}
      <div className="fixed right-4 top-4 w-80 space-y-4 max-h-screen overflow-y-auto pb-20
                      xl:block lg:block md:hidden sm:hidden
                      xl:w-80 lg:w-72">
        {/* App Features */}
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/30">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Sparkles className="text-blue-400" size={18} />
            Features
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-gray-300">
              <Edit3 size={16} className="text-blue-400" />
              <span>Create posts with text, images & videos</span>
        </div>
            <div className="flex items-center gap-3 text-gray-300">
              <MessageCircle size={16} className="text-green-400" />
              <span>Real-time replies & interactions</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <TrendingUp size={16} className="text-purple-400" />
              <span>Hashtags & trending topics</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Bell size={16} className="text-yellow-400" />
              <span>Push notifications</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Globe size={16} className="text-pink-400" />
              <span>Progressive Web App</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/30">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Star className="text-yellow-400" size={18} />
            Your Activity
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Posts</span>
              <span className="font-bold text-blue-400">{tweets.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total Likes</span>
              <span className="font-bold text-red-400">
                {tweets.reduce((sum, tweet) => sum + (tweet.likesCount || 0), 0)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Retweets</span>
              <span className="font-bold text-green-400">
                {tweets.reduce((sum, tweet) => sum + (tweet.retweetsCount || 0), 0)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Explore Page - Hashtag discovery and trending
function ExplorePage() {
  const [trending, setTrending] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  useEffect(() => {
    loadTrending();
  }, []);

  const loadTrending = async () => {
    try {
      const response = await apiService.get('/api/trending');
      setTrending(response.hashtags || []);
    } catch (err) {
      console.error('Failed to load trending:', err);
    }
  };

  const handleSearch = async (query: string) => {
    try {
      if (query.trim()) {
        const response = await apiService.get(`/api/search?q=${encodeURIComponent(query)}`);
        setSearchResults(response.results || []);
      } else {
        setSearchResults([]);
      }
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Sidebar />
      <div className="ml-64 max-w-2xl mx-auto border-x border-gray-800 min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-black/80 backdrop-blur-xl border-b border-gray-800 p-4 z-40">
          <h1 className="text-2xl font-bold mb-4">Explore</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search for hashtags, users, or topics..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleSearch(e.target.value);
              }}
              className="w-full bg-gray-900 border border-gray-700 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {searchQuery ? (
            <div>
              <h2 className="text-xl font-bold mb-4">Search Results</h2>
              {searchResults.length > 0 ? (
                searchResults.map((result, index) => (
                  <div key={index} className="p-4 border-b border-gray-800 hover:bg-gray-900/50 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Hash className="text-blue-400" size={20} />
                      <div>
                        <h3 className="font-bold">#{result.hashtag}</h3>
                        <p className="text-gray-500 text-sm">{result.count} posts</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No results found</p>
              )}
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="text-purple-400" />
                Trending Hashtags
              </h2>
              <div className="space-y-2">
                {trending.map((tag, index) => (
                  <div key={index} className="p-4 border border-gray-800 rounded-xl hover:bg-gray-900/50 cursor-pointer transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Hash className="text-blue-400" size={20} />
                        <div>
                          <h3 className="font-bold">#{tag.hashtag}</h3>
                          <p className="text-gray-500 text-sm">{tag.count} posts</p>
                        </div>
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        {tag.growth > 0 ? '+' : ''}{tag.growth}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Notifications Page
function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const response = await apiService.get('/api/notifications');
      setNotifications(response.notifications || []);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await apiService.put(`/api/notifications/${id}/read`);
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === id ? { ...notif, isRead: true } : notif
        )
      );
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Sidebar />
      <div className="ml-64 max-w-2xl mx-auto border-x border-gray-800 min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-black/80 backdrop-blur-xl border-b border-gray-800 p-4 z-40">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bell className="text-yellow-400" />
            Notifications
          </h1>
        </div>

        {/* Notifications List */}
        <div>
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500">Loading notifications...</p>
            </div>
          ) : notifications.length > 0 ? (
            notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-4 border-b border-gray-800 hover:bg-gray-900/50 cursor-pointer transition-all ${
                  !notification.isRead ? 'bg-blue-500/5 border-l-4 border-l-blue-500' : ''
                }`}
                onClick={() => !notification.isRead && markAsRead(notification.id)}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    {notification.type === 'like' && <Heart className="text-red-400" size={20} />}
                    {notification.type === 'retweet' && <Repeat2 className="text-green-400" size={20} />}
                    {notification.type === 'follow' && <UserPlus className="text-blue-400" size={20} />}
                    {notification.type === 'reply' && <MessageCircle className="text-purple-400" size={20} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-white">
                      <span className="font-bold">@{notification.fromUser?.username}</span> 
                      {notification.type === 'like' && ' liked your post'}
                      {notification.type === 'retweet' && ' retweeted your post'}
                      {notification.type === 'follow' && ' started following you'}
                      {notification.type === 'reply' && ' replied to your post'}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <Bell size={64} className="mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">No notifications yet</h3>
              <p className="text-gray-500">When someone interacts with your posts, you'll see it here!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Bookmarks Page
function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      const response = await apiService.get('/api/bookmarks');
      setBookmarks(response.bookmarks || []);
    } catch (err) {
      console.error('Failed to load bookmarks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Sidebar />
      <div className="ml-64 max-w-2xl mx-auto border-x border-gray-800 min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-black/80 backdrop-blur-xl border-b border-gray-800 p-4 z-40">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bookmark className="text-orange-400" />
            Bookmarks
          </h1>
        </div>

        {/* Bookmarks List */}
        <div>
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500">Loading bookmarks...</p>
            </div>
          ) : bookmarks.length > 0 ? (
            bookmarks.map((bookmark) => (
              <TweetCard key={bookmark.id} tweet={bookmark.tweet} />
            ))
          ) : (
            <div className="p-12 text-center">
              <Bookmark size={64} className="mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Save posts for later</h3>
              <p className="text-gray-500">
                Bookmark posts to easily find them again. Click the bookmark icon on any post to save it here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Settings Page
function SettingsPage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Sidebar />
      <div className="ml-64 max-w-2xl mx-auto border-x border-gray-800 min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-black/80 backdrop-blur-xl border-b border-gray-800 p-4 z-40">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Settings className="text-gray-400" />
            Settings
          </h1>
        </div>

        {/* Settings Content */}
        <div className="p-4 space-y-6">
          {/* Account Section */}
          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <User className="text-blue-400" />
              Account
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Username</p>
                  <p className="text-gray-500 text-sm">@{user?.username}</p>
                </div>
                <button className="text-blue-400 hover:underline">Edit</button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Display Name</p>
                  <p className="text-gray-500 text-sm">{user?.displayName}</p>
                </div>
                <button className="text-blue-400 hover:underline">Edit</button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-500 text-sm">{user?.email}</p>
                </div>
                <button className="text-blue-400 hover:underline">Edit</button>
              </div>
            </div>
          </div>

          {/* Privacy Section */}
          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <h2 className="text-lg font-bold mb-4">Privacy & Safety</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Private Account</p>
                  <p className="text-gray-500 text-sm">Only followers can see your posts</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-gray-500 text-sm">Add an extra layer of security</p>
                </div>
                <button className="text-blue-400 hover:underline">Setup</button>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <h2 className="text-lg font-bold mb-4">Notifications</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-gray-500 text-sm">Get notified of activity on your posts</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-gray-500 text-sm">Receive updates via email</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-900/20 rounded-xl p-6 border border-red-700/50">
            <h2 className="text-lg font-bold mb-4 text-red-400">Danger Zone</h2>
            <div className="space-y-4">
              <button 
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition-all"
              >
                Sign Out
              </button>
              <button className="w-full border border-red-600 text-red-400 hover:bg-red-600 hover:text-white py-3 rounded-lg font-medium transition-all">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/home" replace />} />
          <Route path="/register" element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/home" replace />} />
          <Route path="/home" element={isAuthenticated ? <HomePage /> : <Navigate to="/login" replace />} />
          <Route path="/profile/:username" element={isAuthenticated ? <ProfilePage /> : <Navigate to="/login" replace />} />
          <Route path="/explore" element={isAuthenticated ? <ExplorePage /> : <Navigate to="/login" replace />} />
          <Route path="/notifications" element={isAuthenticated ? <NotificationsPage /> : <Navigate to="/login" replace />} />
          <Route path="/bookmarks" element={isAuthenticated ? <BookmarksPage /> : <Navigate to="/login" replace />} />
          <Route path="/settings" element={isAuthenticated ? <SettingsPage /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;