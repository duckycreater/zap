import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Calendar, AlertCircle, Clock, Zap, Star, Trophy, Target, Globe, Heart, CheckCircle, XCircle, Shield } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

interface UserType {
  email: string;
  name: string;
  age: number;
  avatar: string;
  bio: string;
  language: 'en' | 'zh' | 'vi';
  accountType: 'student' | 'teacher';
}

interface AuthProps {
  onAuthSuccess: (user: UserType) => void;
}

// REPLACE THESE WITH YOUR ACTUAL SUPABASE VALUES FROM DASHBOARD
const supabaseUrl = 'https://tpjomlmibetckgieszio.supabase.co'; // From Project Settings > API > URL
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwam9tbG1pYmV0Y2tnaWVzemlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxMDcxMzgsImV4cCI6MjA2OTY4MzEzOH0.qyuNeVlD6zj1gU5ub7nFMEl6G0FSKf9P9lYRJNcJw2g'; // From Project Settings > API > anon public key
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const RATE_LIMIT_TIME = 60 * 1000; // 1 minute for reset password rate limit

async function signUp(
  email: string,
  password: string,
  name: string,
  age: number,
  avatar: string,
  bio: string,
  language: 'en' | 'zh' | 'vi',
  accountType: 'student' | 'teacher'
): Promise<UserType | null> {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        age,
        avatar,
        bio,
        language,
        accountType
      }
    }
  });
  if (error) throw error;
  if (data.session) {
    return {
      email: data.user!.email!,
      name: data.user!.user_metadata.name,
      age: data.user!.user_metadata.age,
      avatar: data.user!.user_metadata.avatar,
      bio: data.user!.user_metadata.bio,
      language: data.user!.user_metadata.language,
      accountType: data.user!.user_metadata.accountType
    };
  } else {
    return null;
  }
}

async function signIn(email: string, password: string): Promise<UserType> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  if (error) throw error;
  return {
    email: data.user!.email!,
    name: data.user!.user_metadata.name,
    age: data.user!.user_metadata.age,
    avatar: data.user!.user_metadata.avatar,
    bio: data.user!.user_metadata.bio,
    language: data.user!.user_metadata.language,
    accountType: data.user!.user_metadata.accountType
  };
}

async function resetPassword(email: string): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(email);
  if (error) throw error;
}

function checkEmailRateLimit(): { canSend: boolean; waitTime: number } {
  const lastReset = localStorage.getItem('last-reset-time');
  if (lastReset) {
    const timeSince = Date.now() - parseInt(lastReset);
    if (timeSince < RATE_LIMIT_TIME) {
      return { canSend: false, waitTime: Math.ceil((RATE_LIMIT_TIME - timeSince) / 1000) };
    }
  }
  localStorage.setItem('last-reset-time', Date.now().toString());
  return { canSend: true, waitTime: 0 };
}

const availableAvatars = ['😊', '😎', '🤓', '😄', '🥳', '🚀', '⭐', '🎯', '💡', '🔥'];

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
];

const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'zh' | 'vi'>('en');
  const [formStartTime, setFormStartTime] = useState<number>(0);
  const [honeyPot, setHoneyPot] = useState('');
  const [challengeNum1, setChallengeNum1] = useState(0);
  const [challengeNum2, setChallengeNum2] = useState(0);
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordValidation, setPasswordValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });
  console.log("Supabase URL:", import.meta.env.VITE_SUPABASE_URL);
  console.log("Supabase Key:", import.meta.env.VITE_SUPABASE_ANON_KEY?.slice(0,10) + "...");


  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    age: 16,
    avatar: '😊',
    bio: '',
    language: 'en' as 'en' | 'zh' | 'vi',
    accountType: 'student' as 'student' | 'teacher',
  });

  // Khởi tạo thời gian bắt đầu form và challenge math
  useEffect(() => {
    setFormStartTime(Date.now());
    setChallengeNum1(Math.floor(Math.random() * 10) + 1);
    setChallengeNum2(Math.floor(Math.random() * 10) + 1);
  }, []);

  const getLanguageText = (key: string, lang: 'en' | 'zh' | 'vi') => {
    const texts = {
      en: {
        welcome: 'Welcome Back!',
        join: 'Join the Tank!',
        signInSubtitle: 'Sign in to continue your journey',
        signUpSubtitle: 'Create your account to get started',
        signIn: 'Sign In',
        signUp: 'Sign Up',
        email: 'Email Address',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        name: 'Full Name',
        age: 'Age',
        language: 'Preferred Language',
        accountType: 'Account Type',
        student: 'Student',
        teacher: 'Teacher',
        avatar: 'Choose Your Avatar',
        bio: 'Bio (Optional)',
        createAccount: 'Create Account',
        forgotPassword: 'Forgot Password?',
        resetPassword: 'Reset Password',
        resetPasswordSubtitle: 'Enter your email to receive a reset link',
        sendResetLink: 'Send Reset Link',
        backToLogin: 'Back to Login',
        enterEmail: 'Enter your email',
        enterPassword: 'Enter your password',
        enterConfirmPassword: 'Confirm your password',
        yourName: 'Your name',
        tellAboutYourself: 'Tell us about yourself...',
        createPassword: 'Create a password (min 6 characters)',
        signingIn: 'Signing In...',
        creatingAccount: 'Creating Account...',
        loading: 'Loading...',
        pitchIdeasTitle: 'Pitch Your Ideas',
        pitchIdeasDesc: 'Present your business concepts to AI sharks',
        earnPointsTitle: 'Earn Points & Badges',
        earnPointsDesc: 'Get rewarded for great pitches and learning',
        learnSkillsTitle: 'Learn Business Skills',
        learnSkillsDesc: 'Master entrepreneurship and investment concepts',
        trackProgressTitle: 'Track Progress',
        trackProgressDesc: 'Monitor your growth and achievements',
        botDetected: 'Bot activity detected. Please try again later.',
        formTooFast: 'Form submitted too quickly. Please fill out the form properly.',
        challengeQuestion: 'What is',
        challengePlus: '+',
        challengeEquals: '?',
        incorrectChallenge: 'Incorrect answer to security question.',
        passwordsDontMatch: 'Passwords do not match.',
        passwordTooWeak: 'Password is too weak. Please meet all requirements.',
        emailInvalid: 'Please enter a valid email address.',
        passwordRequirements: 'Password Requirements:',
        minLength: 'At least 8 characters',
        uppercase: 'One uppercase letter',
        lowercase: 'One lowercase letter',
        number: 'One number',
        special: 'One special character',
        passwordMatch: 'Passwords match',
        passwordNoMatch: 'Passwords do not match',
        strongPassword: 'Strong password',
        weakPassword: 'Weak password',
        mediumPassword: 'Medium password'
      },
      zh: {
        welcome: '欢迎回来！',
        join: '加入鲨鱼池！',
        signInSubtitle: '登录继续您的旅程',
        signUpSubtitle: '创建您的账户开始使用',
        signIn: '登录',
        signUp: '注册',
        email: '电子邮箱',
        password: '密码',
        confirmPassword: '确认密码',
        name: '姓名',
        age: '年龄',
        language: '首选语言',
        accountType: '账户类型',
        student: '学生',
        teacher: '教师',
        avatar: '选择头像',
        bio: '个人简介（可选）',
        createAccount: '创建账户',
        forgotPassword: '忘记密码？',
        resetPassword: '重置密码',
        resetPasswordSubtitle: '输入您的邮箱以接收重置链接',
        sendResetLink: '发送重置链接',
        backToLogin: '返回登录',
        enterEmail: '输入您的邮箱',
        enterPassword: '输入您的密码',
        enterConfirmPassword: '确认您的密码',
        yourName: '您的姓名',
        tellAboutYourself: '告诉我们关于您的信息...',
        createPassword: '创建密码（至少6个字符）',
        signingIn: '登录中...',
        creatingAccount: '创建账户中...',
        loading: '加载中...',
        pitchIdeasTitle: '展示您的想法',
        pitchIdeasDesc: '向AI鲨鱼展示您的商业概念',
        earnPointsTitle: '赚取积分和徽章',
        earnPointsDesc: '因出色的推介和学习获得奖励',
        learnSkillsTitle: '学习商业技能',
        learnSkillsDesc: '掌握创业和投资概念',
        trackProgressTitle: '跟踪进度',
        trackProgressDesc: '监控您的成长和成就',
        botDetected: '检测到机器人活动。请稍后重试。',
        formTooFast: '表单提交太快。请正确填写表单。',
        challengeQuestion: '什么是',
        challengePlus: '+',
        challengeEquals: '？',
        incorrectChallenge: '安全问题答案不正确。',
        passwordsDontMatch: '密码不匹配。',
        passwordTooWeak: '密码太弱。请满足所有要求。',
        emailInvalid: '请输入有效的电子邮箱地址。',
        passwordRequirements: '密码要求：',
        minLength: '至少8个字符',
        uppercase: '一个大写字母',
        lowercase: '一个小写字母',
        number: '一个数字',
        special: '一个特殊字符',
        passwordMatch: '密码匹配',
        passwordNoMatch: '密码不匹配',
        strongPassword: '强密码',
        weakPassword: '弱密码',
        mediumPassword: '中等密码'
      },
      vi: {
        welcome: 'Chào Mừng Trở Lại!',
        join: 'Tham Gia Bể Cá Mập!',
        signInSubtitle: 'Đăng nhập để tiếp tục hành trình',
        signUpSubtitle: 'Tạo tài khoản để bắt đầu',
        signIn: 'Đăng Nhập',
        signUp: 'Đăng Ký',
        email: 'Địa Chỉ Email',
        password: 'Mật Khẩu',
        confirmPassword: 'Xác Nhận Mật Khẩu',
        name: 'Họ Tên',
        age: 'Tuổi',
        language: 'Ngôn Ngữ Ưa Thích',
        accountType: 'Loại Tài Khoản',
        student: 'Học Sinh',
        teacher: 'Giáo Viên',
        avatar: 'Chọn Hình Đại Diện',
        bio: 'Tiểu Sử (Tùy Chọn)',
        createAccount: 'Tạo Tài Khoản',
        forgotPassword: 'Quên Mật Khẩu?',
        resetPassword: 'Đặt Lại Mật Khẩu',
        resetPasswordSubtitle: 'Nhập email để nhận liên kết đặt lại',
        sendResetLink: 'Gửi Liên Kết Đặt Lại',
        backToLogin: 'Quay Lại Đăng Nhập',
        enterEmail: 'Nhập email của bạn',
        enterPassword: 'Nhập mật khẩu của bạn',
        enterConfirmPassword: 'Xác nhận mật khẩu của bạn',
        yourName: 'Tên của bạn',
        tellAboutYourself: 'Hãy kể về bản thân bạn...',
        createPassword: 'Tạo mật khẩu (tối thiểu 6 ký tự)',
        signingIn: 'Đang Đăng Nhập...',
        creatingAccount: 'Đang Tạo Tài Khoản...',
        loading: 'Đang Tải...',
        pitchIdeasTitle: 'Trình Bày Ý Tưởng',
        pitchIdeasDesc: 'Trình bày ý tưởng kinh doanh với AI sharks',
        earnPointsTitle: 'Kiếm Điểm & Huy Hiệu',
        earnPointsDesc: 'Nhận thưởng cho những bài thuyết trình tuyệt vời',
        learnSkillsTitle: 'Học Kỹ Năng Kinh Doanh',
        learnSkillsDesc: 'Thành thạo khái niệm khởi nghiệp và đầu tư',
        trackProgressTitle: 'Theo Dõi Tiến Độ',
        trackProgressDesc: 'Giám sát sự phát triển và thành tích của bạn',
        botDetected: 'Phát hiện hoạt động bot. Vui lòng thử lại sau.',
        formTooFast: 'Form được submit quá nhanh. Vui lòng điền form đúng cách.',
        challengeQuestion: 'Bao nhiêu là',
        challengePlus: '+',
        challengeEquals: '?',
        incorrectChallenge: 'Câu trả lời sai cho câu hỏi bảo mật.',
        passwordsDontMatch: 'Mật khẩu không khớp.',
        passwordTooWeak: 'Mật khẩu quá yếu. Vui lòng đáp ứng tất cả yêu cầu.',
        emailInvalid: 'Vui lòng nhập địa chỉ email hợp lệ.',
        passwordRequirements: 'Yêu cầu mật khẩu:',
        minLength: 'Ít nhất 8 ký tự',
        uppercase: 'Một chữ cái viết hoa',
        lowercase: 'Một chữ cái viết thường',
        number: 'Một số',
        special: 'Một ký tự đặc biệt',
        passwordMatch: 'Mật khẩu khớp',
        passwordNoMatch: 'Mật khẩu không khớp',
        strongPassword: 'Mật khẩu mạnh',
        weakPassword: 'Mật khẩu yếu',
        mediumPassword: 'Mật khẩu trung bình'
      },
    };
    return texts[lang][key] || texts.en[key];
  };

  const features = [
    {
      icon: Target,
      title: getLanguageText('pitchIdeasTitle', currentLanguage),
      description: getLanguageText('pitchIdeasDesc', currentLanguage),
      color: 'from-duolingo-blue to-duolingo-blue-dark',
    },
    {
      icon: Trophy,
      title: getLanguageText('earnPointsTitle', currentLanguage),
      description: getLanguageText('earnPointsDesc', currentLanguage),
      color: 'from-duolingo-yellow to-duolingo-yellow-dark',
    },
    {
      icon: Star,
      title: getLanguageText('learnSkillsTitle', currentLanguage),
      description: getLanguageText('learnSkillsDesc', currentLanguage),
      color: 'from-duolingo-purple to-duolingo-purple-dark',
    },
    {
      icon: Heart,
      title: getLanguageText('trackProgressTitle', currentLanguage),
      description: getLanguageText('trackProgressDesc', currentLanguage),
      color: 'from-duolingo-red to-duolingo-red-dark',
    },
  ];

  // Email validation
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Password strength calculation
  const calculatePasswordStrength = (password: string) => {
    const validation = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };

    setPasswordValidation(validation);

    const score = Object.values(validation).filter(Boolean).length;
    setPasswordStrength(score);
    return score;
  };

  const getPasswordStrengthText = (strength: number) => {
    if (strength < 3) return getLanguageText('weakPassword', currentLanguage);
    if (strength < 5) return getLanguageText('mediumPassword', currentLanguage);
    return getLanguageText('strongPassword', currentLanguage);
  };

  const getPasswordStrengthColor = (strength: number) => {
    if (strength < 3) return 'text-duolingo-red bg-duolingo-red/10';
    if (strength < 5) return 'text-duolingo-orange bg-duolingo-orange/10';
    return 'text-duolingo-green bg-duolingo-green/10';
  };

  const passwordsMatch = formData.password === formData.confirmPassword;
  const isPasswordStrong = passwordStrength >= 4;

  const validateBotChecks = () => {
    const timeSpent = Date.now() - formStartTime;
    if (honeyPot !== '') {
      return getLanguageText('botDetected', currentLanguage);
    }
    if (timeSpent < 5000) { // Tăng thời gian tối thiểu lên 5 giây để mạnh hơn
      return getLanguageText('formTooFast', currentLanguage);
    }
    if (parseInt(challengeAnswer) !== challengeNum1 + challengeNum2) {
      return getLanguageText('incorrectChallenge', currentLanguage);
    }
    return null;
  };

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      const botError = validateBotChecks();
      if (botError) {
        setError(botError);
        setIsLoading(false);
        return;
      }

      if (isSignUp && formData.password !== formData.confirmPassword) {
        setError(getLanguageText('passwordsDontMatch', currentLanguage));
        setIsLoading(false);
        return;
      }

      if (isSignUp && !isPasswordStrong) {
        setError(getLanguageText('passwordTooWeak', currentLanguage));
        setIsLoading(false);
        return;
      }

      if (!isValidEmail(formData.email)) {
        setError(getLanguageText('emailInvalid', currentLanguage));
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError('');
      setSuccess('');

      try {
        if (isSignUp) {
          if (formData.age < 13 || formData.age > 25) {
            setError(getLanguageText('age', currentLanguage) + ' must be between 13 and 25 for this platform');
            return;
          }

          const user = await signUp(
            formData.email,
            formData.password,
            formData.name,
            formData.age,
            formData.avatar,
            formData.bio,
            formData.language,
            formData.accountType
          );
          if (user) {
            onAuthSuccess(user);
          } else {
            setSuccess('Please check your email to verify your account before signing in.');
          }
        } else {
          const user = await signIn(formData.email, formData.password);
          onAuthSuccess(user);
        }
      } catch (error: any) {
        console.error('Auth error:', error);
        if (error.message.includes('wait') && error.message.includes('seconds')) {
          setError(`⏱️ ${error.message}`);
        } else if (error.message.includes('rate limit') || error.message.includes('rate_limit')) {
          setError('⏱️ Too many requests. Please wait a moment before trying again.');
        } else {
          setError(error.message || 'An error occurred during authentication');
        }
      } finally {
        setIsLoading(false);
        // Reset cho lần sau
        setFormStartTime(Date.now());
        setHoneyPot('');
        setChallengeAnswer('');
        setChallengeNum1(Math.floor(Math.random() * 10) + 1);
        setChallengeNum2(Math.floor(Math.random() * 10) + 1);
      }
    },
    [isSignUp, formData, honeyPot, formStartTime, challengeAnswer, challengeNum1, challengeNum2, currentLanguage, onAuthSuccess]
  );

  const handleForgotPassword = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.email) {
        setError('Please enter your email address');
        return;
      }

      const botError = validateBotChecks();
      if (botError) {
        setError(botError);
        return;
      }

      const rateLimit = checkEmailRateLimit();
      if (!rateLimit.canSend) {
        setError(`⏱️ Please wait ${rateLimit.waitTime} seconds before requesting another password reset email.`);
        return;
      }

      setIsLoading(true);
      setError('');
      setSuccess('');

      try {
        await resetPassword(formData.email);
        setSuccess('Password reset email sent! Check your inbox.');
        setShowForgotPassword(false);
      } catch (error: any) {
        console.error('Password reset error:', error);
        if (error.message.includes('wait') && error.message.includes('seconds')) {
          setError(`⏱️ ${error.message}`);
        } else if (error.message.includes('rate limit') || error.message.includes('rate_limit')) {
          setError('⏱️ Too many password reset requests. Please wait a moment before trying again.');
        } else {
          setError(error.message || 'Failed to send password reset email');
        }
      } finally {
        setIsLoading(false);
        setFormStartTime(Date.now());
        setHoneyPot('');
        setChallengeAnswer('');
        setChallengeNum1(Math.floor(Math.random() * 10) + 1);
        setChallengeNum2(Math.floor(Math.random() * 10) + 1);
      }
    },
    [formData.email, honeyPot, formStartTime, challengeAnswer, challengeNum1, challengeNum2, currentLanguage]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: name === 'age' ? parseInt(value) || 16 : value,
      }));
      
      // Calculate password strength for password field
      if (name === 'password') {
        calculatePasswordStrength(value);
      }
      
      if (error) setError('');
      if (success) setSuccess('');
    },
    [error, success]
  );

  const handleChallengeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChallengeAnswer(e.target.value);
  };

  const handleLanguageChange = useCallback((newLanguage: 'en' | 'zh' | 'vi') => {
    setCurrentLanguage(newLanguage);
    setFormData((prev) => ({ ...prev, language: newLanguage }));
  }, []);

  // Forgot Password Form
  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-duolingo-green/10 via-white to-duolingo-blue/10 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-card-hover p-8 max-w-md w-full border-4 border-duolingo-gray-100"
        >
          {/* Language Selector */}
          <div className="flex justify-end mb-6">
            <div className="flex items-center space-x-2 bg-duolingo-gray-50 rounded-2xl px-4 py-2">
              <Globe className="h-4 w-4 text-duolingo-gray-600" />
              <select
                value={currentLanguage}
                onChange={(e) => handleLanguageChange(e.target.value as 'en' | 'zh' | 'vi')}
                className="text-sm border-none bg-transparent focus:ring-0 text-duolingo-gray-700 font-medium"
                aria-label={getLanguageText('language', currentLanguage)}
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="text-4xl mb-4">🔑</div>
            <h2 className="text-3xl font-bold text-duolingo-gray-800 mb-2 font-display">
              {getLanguageText('resetPassword', currentLanguage)}
            </h2>
            <p className="text-duolingo-gray-600">
              {getLanguageText('resetPasswordSubtitle', currentLanguage)}
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-duolingo-red/10 border-2 border-duolingo-red/20 text-duolingo-red px-4 py-3 rounded-2xl mb-6 font-medium flex items-center gap-3"
              >
                {error.includes('⏱️') || error.includes('bot') || error.includes('form') || error.includes('incorrect') ? (
                  <Clock className="h-5 w-5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                )}
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleForgotPassword} className="space-y-6">
            {/* Honeypot field */}
            <input
              type="text"
              name="honeypot"
              value={honeyPot}
              onChange={(e) => setHoneyPot(e.target.value)}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div>
              <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                {getLanguageText('email', currentLanguage)}
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-duolingo-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                  placeholder={getLanguageText('enterEmail', currentLanguage)}
                  required
                  aria-label={getLanguageText('email', currentLanguage)}
                />
              </div>
            </div>

            {/* Math Challenge */}
            <div>
              <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                {getLanguageText('challengeQuestion', currentLanguage)} {challengeNum1} {getLanguageText('challengePlus', currentLanguage)} {challengeNum2} {getLanguageText('challengeEquals', currentLanguage)}
              </label>
              <input
                type="number"
                value={challengeAnswer}
                onChange={handleChallengeChange}
                className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white py-4 rounded-2xl font-bold text-lg shadow-duolingo hover:shadow-duolingo-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label={getLanguageText('sendResetLink', currentLanguage)}
            >
              {isLoading ? getLanguageText('loading', currentLanguage) : getLanguageText('sendResetLink', currentLanguage)}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setShowForgotPassword(false)}
              className="w-full bg-duolingo-gray-100 text-duolingo-gray-700 py-3 rounded-2xl font-bold hover:bg-duolingo-gray-200 transition-all"
              aria-label={getLanguageText('backToLogin', currentLanguage)}
            >
              {getLanguageText('backToLogin', currentLanguage)}
            </motion.button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-duolingo-green/10 via-white to-duolingo-blue/10 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding & Features */}
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="flex items-center justify-center lg:justify-start space-x-3 mb-6"
            >
              <div className="bg-gradient-to-br from-duolingo-green to-duolingo-green-dark p-4 rounded-2xl shadow-duolingo">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-duolingo-gray-800 font-display">Mini Shark Tank</h1>
                <p className="text-duolingo-green font-bold">Teen Edition</p>
              </div>
            </motion.div>
            <p className="text-2xl text-duolingo-gray-700 mb-3 font-bold">The Ultimate Pitch Training Platform</p>
            <p className="text-duolingo-gray-600 text-lg">
              Practice your entrepreneurial skills, get AI feedback, and learn from the best!
            </p>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="relative">
            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Business presentation"
              className="rounded-3xl shadow-card-hover w-full h-64 object-cover border-4 border-white"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-duolingo-green/20 to-transparent rounded-3xl"></div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-all duration-300 border-2 border-duolingo-gray-100"
              >
                <div className={`bg-gradient-to-br ${feature.color} p-3 rounded-xl mb-3 inline-block shadow-lg`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-duolingo-gray-800 text-sm font-display">{feature.title}</h3>
                <p className="text-xs text-duolingo-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side - Auth Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl shadow-card-hover p-8 border-4 border-duolingo-gray-100"
        >
          <div className="flex justify-end mb-6">
            <div className="flex items-center space-x-2 bg-duolingo-gray-50 rounded-2xl px-4 py-2">
              <Globe className="h-4 w-4 text-duolingo-gray-600" />
              <select
                value={currentLanguage}
                onChange={(e) => handleLanguageChange(e.target.value as 'en' | 'zh' | 'vi')}
                className="text-sm border-none bg-transparent focus:ring-0 text-duolingo-gray-700 font-medium"
                aria-label={getLanguageText('language', currentLanguage)}
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl mb-4"
            >
              🦈
            </motion.div>
            <h2 className="text-3xl font-bold text-duolingo-gray-800 mb-2 font-display">
              {isSignUp ? getLanguageText('join', currentLanguage) : getLanguageText('welcome', currentLanguage)}
            </h2>
            <p className="text-duolingo-gray-600">
              {isSignUp ? getLanguageText('signUpSubtitle', currentLanguage) : getLanguageText('signInSubtitle', currentLanguage)}
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-duolingo-red/10 border-2 border-duolingo-red/20 text-duolingo-red px-4 py-3 rounded-2xl mb-6 font-medium flex items-center gap-3"
              >
                {error.includes('⏱️') || error.includes('bot') || error.includes('form') || error.includes('incorrect') ? (
                  <Clock className="h-5 w-5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                )}
                <span>{error}</span>
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-duolingo-green/10 border-2 border-duolingo-green/20 text-duolingo-green px-4 py-3 rounded-2xl mb-6 font-medium"
              >
                {success}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex bg-duolingo-gray-100 rounded-2xl p-1 mb-6">
            <button
              onClick={() => {
                setIsSignUp(false);
                setError('');
                setSuccess('');
              }}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                !isSignUp ? 'bg-white text-duolingo-green shadow-card' : 'text-duolingo-gray-600 hover:text-duolingo-gray-800'
              }`}
              aria-label={getLanguageText('signIn', currentLanguage)}
            >
              {getLanguageText('signIn', currentLanguage)}
            </button>
            <button
              onClick={() => {
                setIsSignUp(true);
                setError('');
                setSuccess('');
              }}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                isSignUp ? 'bg-white text-duolingo-green shadow-card' : 'text-duolingo-gray-600 hover:text-duolingo-gray-800'
              }`}
              aria-label={getLanguageText('signUp', currentLanguage)}
            >
              {getLanguageText('signUp', currentLanguage)}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {!isSignUp ? (
              <motion.form
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Honeypot field */}
                <input
                  type="text"
                  name="honeypot"
                  value={honeyPot}
                  onChange={(e) => setHoneyPot(e.target.value)}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('email', currentLanguage)}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-duolingo-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      placeholder={getLanguageText('enterEmail', currentLanguage)}
                      required
                      aria-label={getLanguageText('email', currentLanguage)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('password', currentLanguage)}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-duolingo-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-14 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      placeholder={getLanguageText('enterPassword', currentLanguage)}
                      required
                      aria-label={getLanguageText('password', currentLanguage)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-duolingo-gray-400 hover:text-duolingo-gray-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {/* Math Challenge */}
                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('challengeQuestion', currentLanguage)} {challengeNum1} {getLanguageText('challengePlus', currentLanguage)} {challengeNum2} {getLanguageText('challengeEquals', currentLanguage)}
                  </label>
                  <input
                    type="number"
                    value={challengeAnswer}
                    onChange={handleChallengeChange}
                    className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                    required
                  />
                </div>

                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm text-duolingo-green hover:text-duolingo-green-dark font-medium transition-colors"
                    aria-label={getLanguageText('forgotPassword', currentLanguage)}
                  >
                    {getLanguageText('forgotPassword', currentLanguage)}
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white py-4 rounded-2xl font-bold text-lg shadow-duolingo hover:shadow-duolingo-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label={getLanguageText('signIn', currentLanguage)}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      {getLanguageText('signingIn', currentLanguage)}
                    </span>
                  ) : (
                    getLanguageText('signIn', currentLanguage)
                  )}
                </motion.button>
              </motion.form>
            ) : (
              <motion.form
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* Honeypot field */}
                <input
                  type="text"
                  name="honeypot"
                  value={honeyPot}
                  onChange={(e) => setHoneyPot(e.target.value)}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                      {getLanguageText('name', currentLanguage)}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      placeholder={getLanguageText('yourName', currentLanguage)}
                      required
                      aria-label={getLanguageText('name', currentLanguage)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                      {getLanguageText('age', currentLanguage)}
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      min="13"
                      max="25"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      required
                      aria-label={getLanguageText('age', currentLanguage)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('email', currentLanguage)}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-duolingo-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      placeholder={getLanguageText('enterEmail', currentLanguage)}
                      required
                      aria-label={getLanguageText('email', currentLanguage)}
                    />
                  </div>
                </div>

                {/* Email Validation Indicator */}
                {formData.email && (
                  <div className="flex items-center space-x-2 text-sm">
                    {isValidEmail(formData.email) ? (
                      <CheckCircle className="h-4 w-4 text-duolingo-green" />
                    ) : (
                      <XCircle className="h-4 w-4 text-duolingo-red" />
                    )}
                    <span className={isValidEmail(formData.email) ? 'text-duolingo-green' : 'text-duolingo-red'}>
                      {isValidEmail(formData.email) ? 'Valid email' : 'Invalid email format'}
                    </span>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('password', currentLanguage)}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-duolingo-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-14 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      placeholder={getLanguageText('createPassword', currentLanguage)}
                      required
                      aria-label={getLanguageText('password', currentLanguage)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-duolingo-gray-400 hover:text-duolingo-gray-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {/* Password Strength Indicator */}
                {isSignUp && formData.password && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-duolingo-gray-700">
                        {getLanguageText('passwordRequirements', currentLanguage)}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getPasswordStrengthColor(passwordStrength)}`}>
                        {getPasswordStrengthText(passwordStrength)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-2 text-xs">
                      {[
                        { key: 'length', text: getLanguageText('minLength', currentLanguage) },
                        { key: 'uppercase', text: getLanguageText('uppercase', currentLanguage) },
                        { key: 'lowercase', text: getLanguageText('lowercase', currentLanguage) },
                        { key: 'number', text: getLanguageText('number', currentLanguage) },
                        { key: 'special', text: getLanguageText('special', currentLanguage) }
                      ].map(({ key, text }) => (
                        <div key={key} className="flex items-center space-x-2">
                          {passwordValidation[key as keyof typeof passwordValidation] ? (
                            <CheckCircle className="h-3 w-3 text-duolingo-green" />
                          ) : (
                            <XCircle className="h-3 w-3 text-duolingo-gray-400" />
                          )}
                          <span className={passwordValidation[key as keyof typeof passwordValidation] ? 'text-duolingo-green' : 'text-duolingo-gray-500'}>
                            {text}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Password Strength Bar */}
                    <div className="w-full bg-duolingo-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          passwordStrength < 3 ? 'bg-duolingo-red' : 
                          passwordStrength < 5 ? 'bg-duolingo-orange' : 'bg-duolingo-green'
                        }`}
                        style={{ width: `${(passwordStrength / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {isSignUp && (
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                      {getLanguageText('confirmPassword', currentLanguage)}
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-duolingo-gray-400" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-14 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                        placeholder={getLanguageText('enterConfirmPassword', currentLanguage)}
                        required
                        aria-label={getLanguageText('confirmPassword', currentLanguage)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-duolingo-gray-400 hover:text-duolingo-gray-600"
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    
                    {/* Password Match Indicator */}
                    {formData.confirmPassword && (
                      <div className="flex items-center space-x-2 text-sm mt-2">
                        {passwordsMatch ? (
                          <CheckCircle className="h-4 w-4 text-duolingo-green" />
                        ) : (
                          <XCircle className="h-4 w-4 text-duolingo-red" />
                        )}
                        <span className={passwordsMatch ? 'text-duolingo-green' : 'text-duolingo-red'}>
                          {passwordsMatch ? getLanguageText('passwordMatch', currentLanguage) : getLanguageText('passwordNoMatch', currentLanguage)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                      {getLanguageText('language', currentLanguage)}
                    </label>
                    <select
                      name="language"
                      value={formData.language}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      aria-label={getLanguageText('language', currentLanguage)}
                    >
                      {languages.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.flag} {lang.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                      {getLanguageText('accountType', currentLanguage)}
                    </label>
                    <select
                      name="accountType"
                      value={formData.accountType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                      aria-label={getLanguageText('accountType', currentLanguage)}
                    >
                      <option value="student">{getLanguageText('student', currentLanguage)}</option>
                      <option value="teacher">{getLanguageText('teacher', currentLanguage)}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('avatar', currentLanguage)}
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {availableAvatars.map((avatar) => (
                      <motion.button
                        key={avatar}
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setFormData((prev) => ({ ...prev, avatar }))}
                        className={`p-3 text-2xl rounded-2xl border-2 transition-all ${
                          formData.avatar === avatar
                            ? 'border-duolingo-green bg-duolingo-green/10 shadow-card'
                            : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'
                        }`}
                        aria-label={`Select avatar ${avatar}`}
                      >
                        {avatar}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('bio', currentLanguage)}
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder={getLanguageText('tellAboutYourself', currentLanguage)}
                    rows={3}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                    aria-label={getLanguageText('bio', currentLanguage)}
                  />
                </div>

                {/* Math Challenge */}
                <div>
                  <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                    {getLanguageText('challengeQuestion', currentLanguage)} {challengeNum1} {getLanguageText('challengePlus', currentLanguage)} {challengeNum2} {getLanguageText('challengeEquals', currentLanguage)}
                  </label>
                  <input
                    type="number"
                    value={challengeAnswer}
                    onChange={handleChallengeChange}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium"
                    required
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading || (isSignUp && (!isPasswordStrong || !passwordsMatch || !isValidEmail(formData.email)))}
                  className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white py-4 rounded-2xl font-bold text-lg shadow-duolingo hover:shadow-duolingo-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label={getLanguageText('createAccount', currentLanguage)}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      {getLanguageText('creatingAccount', currentLanguage)}
                    </span>
                  ) : (
                    getLanguageText('createAccount', currentLanguage)
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;