import { 
  Search, 
  BarChart3, 
  BookOpen, 
  DollarSign, 
  FileText, 
  Users,
  ArrowRight,
  CheckCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Features = () => {
  const features = [
    {
      icon: Search,
      title: "University Discovery",
      description: "Browse through 50+ top Korean universities with detailed profiles, rankings, and admission requirements.",
      highlights: ["Advanced search filters", "University rankings", "Admission requirements"]
    },
    {
      icon: BarChart3,
      title: "Placement Analytics",
      description: "Access comprehensive placement data including employment rates, average salaries, and top recruiting companies.",
      highlights: ["Real-time placement data", "Salary insights", "Industry analysis"]
    },
    {
      icon: BookOpen,
      title: "Course Catalog",
      description: "Explore 500+ courses across various disciplines with detailed curriculum and career outcomes.",
      highlights: ["Detailed curriculum", "Career outcomes", "Prerequisites info"]
    },
    {
      icon: DollarSign,
      title: "Fee Transparency",
      description: "Compare tuition fees, living costs, and available scholarships across different universities.",
      highlights: ["Tuition comparison", "Living cost calculator", "Scholarship opportunities"]
    },
    {
      icon: FileText,
      title: "Application Support",
      description: "Get end-to-end application assistance with document preparation and submission tracking.",
      highlights: ["Document checklist", "Application tracking", "Expert guidance"]
    },
    {
      icon: Users,
      title: "Student Community",
      description: "Connect with current students and alumni for insights, mentorship, and networking opportunities.",
      highlights: ["Peer connections", "Alumni network", "Mentorship programs"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-6">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Complete Solution</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Study in Korea
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive platform provides all the tools and information you need to make informed decisions about your Korean education journey.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="group p-8 rounded-2xl border border-border bg-gradient-card hover:shadow-card transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-xl mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {feature.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mb-6">
                {feature.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Learn More */}
              <Button variant="ghost" className="group-hover:text-primary">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Button variant="hero" size="xl">
            Explore All Features
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;