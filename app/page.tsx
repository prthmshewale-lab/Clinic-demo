import Link from 'next/link';
import { 
  Star, StarHalf, ShieldCheck, Clock, LockKeyhole, MonitorCheck, 
  Accessibility, Activity, ShieldAlert, Brain, CloudRain, Heart, 
  TrendingUp, Flower2, User, ArrowRight 
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FAQ from '@/components/FAQ';

export default function Home() {
  return (
    <div className="bg-background-cream min-h-screen flex flex-col text-gray-800">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white text-black px-3 py-2 rounded z-[100]">Skip to content</a>
      
      <Header />

      <main id="main" className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-bg pt-16 pb-24 px-4 sm:px-6 md:px-10">
          <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
            <div className="mb-8 flex items-center justify-center space-x-2 p-3 bg-white rounded-full shadow-lg border border-primary-light/30">
              <div className="flex text-accent-copper">
                <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                <StarHalf className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
              </div>
              <p className="text-xs font-semibold text-gray-700">
                Trusted by over 10,000 Calgarians
              </p>
            </div>

            <h1 className="text-[1.890rem] sm:text-6xl md:text-7xl font-extrabold text-primary-dark max-w-5xl mb-6 leading-snug">
              Professional Therapy, <span className="text-primary-light">Personalized</span> for You
            </h1>

            <p className="text-sm sm:text-xl text-gray-600 max-w-3xl mb-12 font-normal">
              Connect with a licensed, experienced therapist dedicated to helping
              you heal and grow all from the comfort and privacy of your home.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
              <Link href="/services" className="py-4 px-8 bg-primary-light text-white font-bold text-xl rounded-xl shadow-lg hover:shadow-2xl hover:bg-primary-dark transition-all duration-300 active:scale-95 transform">
                Start Your Journey
              </Link>
              <Link href="/about" className="py-4 px-8 bg-white text-primary-dark font-bold text-xl rounded-xl border border-primary-light/50 hover:translate-x-2 hover:bg-primary-light/10 transition-all duration-300">
                Learn More
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6 max-w-4xl">
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-primary-dark">One-on-One</p>
                <p className="text-xs sm:text-sm text-gray-600">Personalized Care</p>
              </div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-primary-dark">100+</p>
                <p className="text-xs sm:text-sm text-gray-600">Lives Supported</p>
              </div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-primary-dark">Flexible</p>
                <p className="text-xs sm:text-sm text-gray-600">Online & In-Person</p>
              </div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-primary-dark">Confidential</p>
                <p className="text-xs sm:text-sm text-gray-600">Safe & Non-Judgmental</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-4xl md:text-5xl font-bold text-primary-dark mb-6 tracking-tight">
                Why Choose <span className="text-primary-light font-extrabold">Me</span>?
              </h2>
              <p className="text-md text-gray-600 max-w-3xl mx-auto leading-relaxed">
                I combine professional expertise with modern convenience to
                provide confidential, compassionate mental health care tailored to
                your life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div className="group p-8 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <ShieldCheck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Licensed & Vetted Professionals</h3>
                <p className="text-gray-600 leading-relaxed">
                  I am a licensed therapist in Alberta, committed to upholding the
                  highest standards of professional clinical practice.
                </p>
              </div>

              <div className="group p-8 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Flexible Scheduling</h3>
                <p className="text-gray-600 leading-relaxed">
                  Book sessions that fit your schedule, with extended evening and
                  weekend availability to suit busy lifestyles.
                </p>
              </div>

              <div className="group p-8 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <LockKeyhole className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Confidential</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our platform uses bank-level encryption and is strictly
                  compliant with privacy regulations to protect your data.
                </p>
              </div>

              <div className="group p-8 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <MonitorCheck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Multiple Formats</h3>
                <p className="text-gray-600 leading-relaxed">
                  Choose the format that works best: live video, phone calls.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 md:px-10 bg-background-cream">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-dark mb-6 tracking-tight">
                Specialized Care for Your <span className="text-primary-light font-extrabold">Needs</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                I specialize in providing targeted, evidence-based support to help
                you navigate your unique challenges.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <Accessibility className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Living with chronic medical conditions</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Support to help you manage stress, build resilience, and improve
                  quality of life while navigating ongoing health challenges.
                </p>
              </Link>
              
              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <Activity className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Motor vehicle accident assessment and reports</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Comprehensive evaluations and reports to support your recovery,
                  insurance, or legal needs after an accident.
                </p>
              </Link>

              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <ShieldAlert className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Trauma & PTSD</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Utilize specialized, compassionate therapy to process traumatic
                  experiences and develop healthy coping.
                </p>
              </Link>

              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Anxiety Stress & Panic disorder</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Develop coping strategies for anxiety, panic attacks, and
                  effective stress management techniques.
                </p>
              </Link>

              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <CloudRain className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Depression / sleep disorders</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Address mood disorders, sadness, and lack of motivation with
                  personalized evidence-based approaches.
                </p>
              </Link>

              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Relationship/Family Issues</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Improve communication, navigate conflict resolution, and
                  strengthen your intimate or platonic relationships.
                </p>
              </Link>

              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Career & Life Transitions</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Address workplace stress, burnout, career transitions, and
                  professional development blocks.
                </p>
              </Link>

              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <Flower2 className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Grief and Loss</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Compassionate support to help you cope, heal, and find balance
                  after a significant loss.
                </p>
              </Link>

              <Link href="/services" className="card-gradient-bg p-8 rounded-2xl text-white transition-all duration-300 hover:shadow-2xl card-hover flex flex-col relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <User className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Childhood Trauma</h3>
                <p className="text-white/80 text-base flex-grow mb-6">
                  Compassionate therapy to help process early experiences,
                  overcome challenges, and build emotional resilience.
                </p>
              </Link>
            </div>

            <div className="text-center mt-16">
              <Link href="/services" className="inline-flex items-center py-3.5 px-8 text-lg font-bold text-white bg-primary-dark rounded-xl hover:bg-primary-light transition duration-250 shadow-lg">
                Explore Our Full Range of Services
                <ArrowRight className="w-5 h-5 ml-3" />
              </Link>
            </div>
          </div>
        </section>

        {/* Simple Steps Section */}
        <section className="py-12 md:py-20 bg-white rounded-2xl shadow-lg mx-4 sm:mx-6 md:mx-10 my-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-dark mb-4">
                Simple Steps to Get Started
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                Our streamlined process makes it easy to begin your journey to
                better mental health.
              </p>
            </div>

            <div className="space-y-8 md:space-y-12">
              <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-8 group cursor-pointer transition-all duration-300 hover:translate-x-0 sm:hover:translate-x-2">
                <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-primary-light/10 rounded-2xl flex items-center justify-center border-2 border-primary-light/30 group-hover:border-primary-light group-hover:bg-primary-light transition-all duration-300 mb-4 sm:mb-0">
                  <span className="text-lg sm:text-2xl font-bold text-primary-dark group-hover:text-white transition-colors duration-300">01</span>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark mb-3 sm:mb-4 group-hover:text-primary-light transition-colors duration-300">
                    Book Your Session
                  </h3>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                    Schedule your first appointment through intake form or contact
                    directly to find a time that works best for you.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-8 group cursor-pointer transition-all duration-300 hover:translate-x-0 sm:hover:translate-x-2">
                <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-primary-light/10 rounded-2xl flex items-center justify-center border-2 border-primary-light/30 group-hover:border-primary-light group-hover:bg-primary-light transition-all duration-300 mb-4 sm:mb-0">
                  <span className="text-lg sm:text-2xl font-bold text-primary-dark group-hover:text-white transition-colors duration-300">02</span>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark mb-3 sm:mb-4 group-hover:text-primary-light transition-colors duration-300">
                    Join Securely on Google Meet
                  </h3>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                    Before your first session, you&apos;ll have a chance to share what
                    you&apos;d like to focus on so therapy can be tailored to your
                    needs.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-8 group cursor-pointer transition-all duration-300 hover:translate-x-0 sm:hover:translate-x-2">
                <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-primary-light/10 rounded-2xl flex items-center justify-center border-2 border-primary-light/30 group-hover:border-primary-light group-hover:bg-primary-light transition-all duration-300 mb-4 sm:mb-0">
                  <span className="text-lg sm:text-2xl font-bold text-primary-dark group-hover:text-white transition-colors duration-300">03</span>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark mb-3 sm:mb-4 group-hover:text-primary-light transition-colors duration-300">
                    Begin Your Healing Journey
                  </h3>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                    Experience compassionate, evidence-based care designed to
                    bring clarity, calm, and connection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 md:px-10 bg-background-cream">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
                Client Success Stories
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Hear from people who have transformed their lives through therapy.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-light/10 rounded-full flex items-center justify-center mr-4">
                    <User className="w-6 h-6 text-primary-light" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark text-lg">Michael T.</p>
                    <p className="text-sm text-gray-500">Anxiety Management</p>
                  </div>
                </div>
                <p className="text-gray-700 italic border-l-4 border-accent-copper pl-4 py-1">
                  &quot;MindCare matched me with a therapist who truly understands
                  anxiety. After just a few sessions, I have tools that actually
                  work. The convenience of online sessions made it possible with
                  my busy schedule.&quot;
                </p>
                <div className="flex text-accent-copper mt-4">
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-light/10 rounded-full flex items-center justify-center mr-4">
                    <User className="w-6 h-6 text-primary-light" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark text-lg">Sarah J.</p>
                    <p className="text-sm text-gray-500">Relationship Counseling</p>
                  </div>
                </div>
                <p className="text-gray-700 italic border-l-4 border-accent-copper pl-4 py-1">
                  &quot;My partner and I were skeptical about online couples therapy,
                  but MindCare exceeded our expectations. Our therapist helped
                  us communicate better than we have in years. Highly recommend!&quot;
                </p>
                <div className="flex text-accent-copper mt-4">
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-light/10 rounded-full flex items-center justify-center mr-4">
                    <User className="w-6 h-6 text-primary-light" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark text-lg">David L.</p>
                    <p className="text-sm text-gray-500">Career Transition</p>
                  </div>
                </div>
                <p className="text-gray-700 italic border-l-4 border-accent-copper pl-4 py-1">
                  &quot;I was struggling with career burnout and direction. My
                  therapist helped me clarify my values and set meaningful goals.
                  The flexibility of evening sessions was perfect for my work
                  schedule.&quot;
                </p>
                <div className="flex text-accent-copper mt-4">
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                  <Star className="w-4 h-4 fill-accent-copper stroke-accent-copper" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQ />

        {/* CTA Section */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 md:px-10 hero-gradient text-white mt-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Ready to Prioritize Your Mental Health?
            </h2>
            <p className="text-lg text-white/80 mb-5 max-w-2xl mx-auto">
              Take the first step toward emotional well-being. Your information is
              always confidential, and you can schedule your first session today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="py-4 px-8 bg-transparent text-white font-bold text-xl rounded-xl border-2 border-white hover:bg-white/20 transition-all duration-300">
                Contact Me
              </Link>
            </div>
            <p className="text-sm text-gray-200 mt-6">
              Most insurance plans accepted • Secure & confidential • Licensed professional
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
