import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  Users, 
  MessageCircle, 
  Calendar, 
  MapPin, 
  Star, 
  TrendingUp,
  Globe,
  BookOpen,
  GraduationCap,
  Building2
} from "lucide-react";

const Community = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
              <Users className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
            Join Our Community
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Connect with fellow students, professionals, and enthusiasts in the Korea-India network. 
            Share experiences, learn from each other, and build lasting relationships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90">
              Join Community
            </Button>
            <Button variant="outline" size="lg">
              Explore Events
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2,500+</div>
              <div className="text-muted-foreground">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">Events Hosted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Community Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover all the ways you can connect, learn, and grow with our community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <MessageCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Discussion Forums</CardTitle>
                <CardDescription>
                  Join topic-specific forums to discuss study abroad, job opportunities, and cultural exchange
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Join Discussions</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Events & Meetups</CardTitle>
                <CardDescription>
                  Attend virtual and in-person events, workshops, and networking sessions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">View Events</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Mentorship Program</CardTitle>
                <CardDescription>
                  Connect with experienced professionals and alumni for guidance and support
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Find Mentor</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Resource Library</CardTitle>
                <CardDescription>
                  Access study materials, guides, and shared resources from community members
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Browse Resources</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Regional Groups</CardTitle>
                <CardDescription>
                  Join location-based groups to connect with members in your area
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Find Groups</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Career Network</CardTitle>
                <CardDescription>
                  Build professional connections and discover job opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Network Now</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Community Activity</h2>
            <p className="text-muted-foreground">See what's happening in our community</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Posts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Recent Discussions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    author: "Priya Sharma",
                    avatar: "PS",
                    title: "Tips for Korean Language Learning",
                    replies: 12,
                    time: "2 hours ago"
                  },
                  {
                    author: "Raj Kumar",
                    avatar: "RK",
                    title: "Job Interview Preparation in Korea",
                    replies: 8,
                    time: "5 hours ago"
                  },
                  {
                    author: "Anjali Patel",
                    avatar: "AP",
                    title: "Cultural Adaptation Stories",
                    replies: 15,
                    time: "1 day ago"
                  }
                ].map((post, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>{post.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{post.author}</span>
                        <span className="text-xs text-muted-foreground">{post.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{post.title}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {post.replies} replies
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    title: "Virtual Korean Language Workshop",
                    date: "Dec 15, 2024",
                    time: "2:00 PM KST",
                    location: "Online",
                    attendees: 45
                  },
                  {
                    title: "Seoul Networking Meetup",
                    date: "Dec 20, 2024",
                    time: "6:00 PM KST",
                    location: "Seoul, Korea",
                    attendees: 28
                  },
                  {
                    title: "Study Abroad Q&A Session",
                    date: "Dec 25, 2024",
                    time: "3:00 PM IST",
                    location: "Online",
                    attendees: 62
                  }
                ].map((event, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium">{event.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {event.attendees} attending
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date} at {event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Members Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Community Members</h2>
            <p className="text-muted-foreground">Meet some of our active and inspiring members</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Kim Min-jung",
                role: "Professor at Seoul National University",
                avatar: "KM",
                expertise: "Education & Research",
                location: "Seoul, Korea",
                rating: 5
              },
              {
                name: "Arun Singh",
                role: "Software Engineer at Samsung",
                avatar: "AS",
                expertise: "Technology",
                location: "Suwon, Korea",
                rating: 5
              },
              {
                name: "Dr. Park Ji-hyun",
                role: "Cultural Exchange Coordinator",
                avatar: "PJ",
                expertise: "Cultural Programs",
                location: "Busan, Korea",
                rating: 5
              }
            ].map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarFallback className="text-lg">{member.avatar}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {[...Array(member.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Badge variant="secondary" className="mb-2">{member.expertise}</Badge>
                  <p className="text-xs text-muted-foreground">{member.location}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Connect with thousands of students and professionals in the Korea-India network. 
            Start your journey today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
              Create Account
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Community;

