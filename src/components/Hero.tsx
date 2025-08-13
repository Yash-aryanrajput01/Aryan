import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Users, BookOpen } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";
import TypedText from "@/components/TypedText";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* VIDEO BACKGROUND - Replace /videos/hero.mp4 with your own video in public/videos */}
        <video className="w-full h-full object-cover opacity-40" autoPlay muted loop playsInline preload="metadata" poster={heroImage} aria-label="INDOIN platform background video">
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        {/* Overlay gradient for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/90" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-gradient-primary rounded-full opacity-20 blur-xl" />
      </div>
      <div className="absolute bottom-20 right-10 animate-float" style={{
      animationDelay: '1s'
    }}>
        <div className="w-20 h-20 bg-accent/30 rounded-full opacity-30 blur-xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 mb-8">
            <Star className="w-4 h-4 text-accent fill-accent" />
            <span className="text-sm font-medium">
              Trusted by 1000+ Indian Students
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
            Your Gateway to
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Korean Universities
            </span>
          </h1>

          {/* Reactive typed text below main heading - edit the words below to change phrases */}
          <div className="text-3xl md:text-5xl font-semibold mb-6">
            {/* EDIT TYPED WORDS HERE: add/remove phrases in the array */}
            <TypedText words={["Study Korea", "Job Korea"]} typingSpeed={110} deletingSpeed={60} pauseTime={1200} className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" />
            {/* Blinking caret - adjust styles if needed */}
            <span className="inline-block w-[2px] h-[1em] align-[-0.15em] bg-foreground/70 ml-1 animate-pulse" aria-hidden="true" />
          </div>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover top Korean universities, compare placement data, courses, and fees. 
            Apply seamlessly with INDOIN's comprehensive platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="xl" className="group">
              Start Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="xl">
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-2">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground">20+</div>
              <div className="text-sm text-muted-foreground">Korean Universities</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-2">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <div className="text-3xl font-bold text-foreground">100+</div>
              <div className="text-sm text-muted-foreground">Course Programs</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-2">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground">90%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;