import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isJobOpen, setIsJobOpen] = useState(false);
  const [isStudyOpen, setIsStudyOpen] = useState(false);
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleJob = () => setIsJobOpen((prev) => !prev);
  const toggleStudy = () => setIsStudyOpen((prev) => !prev);
  const toggleCommunity = () => setIsCommunityOpen((prev) => !prev);
  const toggleNotice = () => setIsNoticeOpen((prev) => !prev);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent border-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10">
              <img 
                src="/LOGO.png" 
                alt="INDOIN Logo" 
                className="w-8 h-8 object-contain"
              />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              INDOIN
            </span>
          </Link>

          {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {/* Study Korea dropdown using NavigationMenu */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent">
                      Study Korea
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-4">
                      <div className="grid grid-cols-1 gap-2 min-w-[220px]">
                        <NavigationMenuLink asChild>
                          <Link to="/university-catalog" className="px-3 py-2 rounded-md hover:bg-accent/20 block">Degree Programs</Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link to="/university-catalog#short-term" className="px-3 py-2 rounded-md hover:bg-accent/20 block">Short-term Program</Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link to="/university-catalog#internships" className="px-3 py-2 rounded-md hover:bg-accent/20 block">Internships</Link>
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              {/* Job Korea dropdown using NavigationMenu */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent">
                      Job Korea
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-4">
                      <div className="grid grid-cols-1 gap-2 min-w-[220px]">
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#job-korea">Job Korea</a>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#internships">Internship</a>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#parttime">Part-time job</a>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#k-job-korea">K job Korea</a>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#k-job-india">K job India</a>
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              {/* Community dropdown using NavigationMenu */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent">
                      Community
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-4">
                      <div className="grid grid-cols-1 gap-2 min-w-[220px]">
                        <NavigationMenuLink asChild>
                          <Link to="/community" className="px-3 py-2 rounded-md hover:bg-accent/20 block">Community</Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#blog">Blog</a>
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              {/* Notice dropdown using NavigationMenu */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent">
                      Notice
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-4">
                      <div className="grid grid-cols-1 gap-2 min-w-[220px]">
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#notice">Notice & News</a>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <a className="px-3 py-2 rounded-md hover:bg-accent/20" href="#important-info">Important Information</a>
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <a href="#sitemap" className="text-foreground hover:text-primary transition-colors">
                Site Map
              </a>
            </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost">Login</Button>
            <Button variant="hero" size="lg">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={toggleMenu}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
                      <div className="md:hidden py-4 border-t border-border animate-fade-up">
            <div className="flex flex-col space-y-4">
              {/* Mobile Study Korea accordion */}
              <button
                onClick={toggleStudy}
                className="flex items-center justify-between text-foreground hover:text-primary transition-colors"
                aria-expanded={isStudyOpen}
                aria-controls="mobile-study-korea"
              >
                <span>Study Korea</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isStudyOpen ? "rotate-180" : ""}`} />
              </button>
              {isStudyOpen && (
                <div id="mobile-study-korea" className="ml-4 flex flex-col space-y-3 animate-fade-in">
                  <Link to="/university-catalog" className="text-muted-foreground hover:text-foreground">Degree Programs</Link>
                  <Link to="/university-catalog#short-term" className="text-muted-foreground hover:text-foreground">Short-term Program</Link>
                  <Link to="/university-catalog#internships" className="text-muted-foreground hover:text-foreground">Internships</Link>
                </div>
              )}

              {/* Mobile Job Korea accordion */}
              <button
                onClick={toggleJob}
                className="flex items-center justify-between text-foreground hover:text-primary transition-colors"
                aria-expanded={isJobOpen}
                aria-controls="mobile-job-korea"
              >
                <span>Job Korea</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isJobOpen ? "rotate-180" : ""}`} />
              </button>
              {isJobOpen && (
                <div id="mobile-job-korea" className="ml-4 flex flex-col space-y-3 animate-fade-in">
                  <a href="#job-korea" className="text-muted-foreground hover:text-foreground">Job Korea</a>
                  <a href="#internships" className="text-muted-foreground hover:text-foreground">Internship</a>
                  <a href="#parttime" className="text-muted-foreground hover:text-foreground">Part-time job</a>
                  <a href="#k-job-korea" className="text-muted-foreground hover:text-foreground">K job Korea</a>
                  <a href="#k-job-india" className="text-muted-foreground hover:text-foreground">K job India</a>
                </div>
              )}

              {/* Mobile Community accordion */}
              <button
                onClick={toggleCommunity}
                className="flex items-center justify-between text-foreground hover:text-primary transition-colors"
                aria-expanded={isCommunityOpen}
                aria-controls="mobile-community"
              >
                <span>Community</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isCommunityOpen ? "rotate-180" : ""}`} />
              </button>
              {isCommunityOpen && (
                <div id="mobile-community" className="ml-4 flex flex-col space-y-3 animate-fade-in">
                  <Link to="/community" className="text-muted-foreground hover:text-foreground">Community</Link>
                  <a href="#blog" className="text-muted-foreground hover:text-foreground">Blog</a>
                </div>
              )}
              {/* Mobile Notice accordion */}
              <button
                onClick={toggleNotice}
                className="flex items-center justify-between text-foreground hover:text-primary transition-colors"
                aria-expanded={isNoticeOpen}
                aria-controls="mobile-notice"
              >
                <span>Notice</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isNoticeOpen ? "rotate-180" : ""}`} />
              </button>
              {isNoticeOpen && (
                <div id="mobile-notice" className="ml-4 flex flex-col space-y-3 animate-fade-in">
                  <a href="#notice" className="text-muted-foreground hover:text-foreground">Notice & News</a>
                  <a href="#important-info" className="text-muted-foreground hover:text-foreground">Important Information</a>
                </div>
              )}
              <a href="#sitemap" className="text-foreground hover:text-primary transition-colors">
                Site Map
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="ghost">Login</Button>
                <Button variant="hero">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;