import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

/*
  SectionsTemplate
  -----------------
  This component provides EDITABLE TEMPLATES for four key sections inspired by your references.
  - Replace content, headings, links, and images as needed.
  - Each block has clear comments showing what to change.

  Anchors used by the navbar:
  - #study, #jobs, #community, #notice
  Sub-anchors for Job Korea dropdown:
  - #job-korea, #internships, #parttime, #k-job-korea, #k-job-india
*/

const SectionsTemplate = () => {
  const navigate = useNavigate();

  return (
    <main className="relative z-10">
      {/* =============== SECTION 1: Explore study options (Cards) =============== */}
      {/* EDIT: Replace copy, icons, and links as needed. */}
      <section id="study" className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Interested in studying in Korea?</h2>
            <p className="mt-2 text-muted-foreground">Explore the best study options for you.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 - Degree Programs */}
            <Card className="hover-scale">
              <CardHeader>
                <CardTitle>Degree Programs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Search for universities, locations, programs, scholarships and more.
                </p>
                {/* EDIT: Update href */}
                <Button 
                  variant="hero" 
                  className="w-full"
                  onClick={() => navigate('/university-catalog')}
                >
                  Search for Degree Programs <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Card 2 - Short-term Programs */}
            <Card className="hover-scale">
              <CardHeader>
                <CardTitle>Short-term Programs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Language and certification courses offered by Korean universities.
                </p>
                {/* EDIT: Update href */}
                <Button variant="outline" className="w-full">
                  Search for Short-term Programs
                </Button>
              </CardContent>
            </Card>

            {/* Card 3 - Internships */}
            <Card className="hover-scale">
              <CardHeader>
                <CardTitle>Internships</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Discover internship opportunities in India and Korea.
                </p>
                {/* EDIT: Update href */}
                <Button variant="outline" className="w-full">
                  Search for Internships
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* =============== SECTION 2: Plan your studies in 5 steps =============== */}
      {/* EDIT: Replace steps and descriptions. Style mirrors your reference. */}
      <section id="plan" className="py-16 md:py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">Plan your studies with Korea in 5 steps</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl">Follow the steps to start your journey.</p>
          </header>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { n: 1, t: "Find a Program of your Choice" },
              { n: 2, t: "Prepare all required documents" },
              { n: 3, t: "Apply to University" },
              { n: 4, t: "Complete Admission & Get Letter" },
              { n: 5, t: "Visa Issuance & Departure" },
            ].map((s) => (
              <Card key={s.n} className="relative">
                <CardHeader>
                  <CardTitle className="text-4xl font-bold">{s.n}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{s.t}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* =============== SECTION 3: Promotional content + Job posts =============== */}
      {/* EDIT: Swap the placeholders with your YouTube embeds or images. */}
      <section id="jobs" className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <article>
            <header className="mb-6">
              <h2 className="text-3xl md:text-4xl font-bold">Promotional Content</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-md border bg-card">
                  <AspectRatio ratio={16 / 9}>
                    {/* REPLACE src with your thumbnail or <iframe> for video */}
                    <img src="/placeholder.svg" alt={`Promotional video ${i}`} className="w-full h-full object-cover" />
                  </AspectRatio>
                  <div className="p-4 text-sm text-muted-foreground">For Those Considering Studying in Korea</div>
                </div>
              ))}
            </div>
          </article>

          <article id="job-korea">
            <header className="mb-6">
              <h2 className="text-3xl md:text-4xl font-bold">Job Korea Recruitment Posts</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Sub-anchors used by the navbar dropdown */}
              <a id="internships" className="rounded-md border bg-card p-4" href="#">
                <img src="/placeholder.svg" alt="Internship logo" className="h-10 w-auto mb-4" />
                <div className="font-medium">Internship Listings</div>
              </a>
              <a id="parttime" className="rounded-md border bg-card p-4" href="#">
                <img src="/placeholder.svg" alt="Part-time logo" className="h-10 w-auto mb-4" />
                <div className="font-medium">Part-time Jobs</div>
              </a>
              <a id="k-job-korea" className="rounded-md border bg-card p-4" href="#">
                <img src="/placeholder.svg" alt="K job Korea logo" className="h-10 w-auto mb-4" />
                <div className="font-medium">K job Korea</div>
              </a>
              <a id="k-job-india" className="rounded-md border bg-card p-4" href="#">
                <img src="/placeholder.svg" alt="K job India logo" className="h-10 w-auto mb-4" />
                <div className="font-medium">K job India</div>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* =============== SECTION 4: Partners =============== */}
      {/* EDIT: Replace placeholder logos with your partner images. */}
      <section id="community" className="py-16 md:py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">Our Partners</h2>
            <p className="mt-2 text-muted-foreground">Showcase organizations supporting INDOIN.</p>
          </header>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <img key={i} src="/placeholder.svg" alt={`Partner logo ${i}`} className="h-12 w-auto mx-auto opacity-80" />
            ))}
          </div>
        </div>
      </section>

      {/* =============== SECTION 5: Notice =============== */}
      {/* EDIT: Turn this into a news/notice list or CTA area */}
      <section id="notice" className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-6">
            <h2 className="text-3xl md:text-4xl font-bold">Notice Board</h2>
            <p className="text-muted-foreground">Add important updates, announcements, and deadlines here.</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle>Notice Title {i}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Short description of the notice. Replace with your content.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default SectionsTemplate;
