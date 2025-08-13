import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, GraduationCap, DollarSign, Users, Star, Calendar, Briefcase } from "lucide-react";
import Navbar from "@/components/Navbar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface University {
  id: number;
  name: string;
  location: string;
  image: string;
  overview: string;
  courses: string[];
  fees: {
    undergraduate: string;
    graduate: string;
    living: string;
  };
  placement: {
    rate: number;
    avgSalary: string;
    topCompanies: string[];
  };
  rating: number;
  students: number;
}

const UniversityCatalog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");

  // Handle smooth scrolling to sections when navigating from navbar
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      }
    }
  }, []);

  const universities: University[] = [
    {
      id: 1,
      name: "Seoul National University",
      location: "Seoul",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      overview: "Seoul National University is Korea's most prestigious university, known for its excellence in research and education across various disciplines.",
      courses: ["Computer Science", "Engineering", "Business Administration", "Medicine", "Arts & Humanities"],
      fees: {
        undergraduate: "$3,000 - $5,000/year",
        graduate: "$4,000 - $6,000/year",
        living: "$8,000 - $12,000/year"
      },
      placement: {
        rate: 95,
        avgSalary: "$45,000",
        topCompanies: ["Samsung", "LG", "Hyundai", "SK Group", "Naver"]
      },
      rating: 4.8,
      students: 28000
    },
    {
      id: 2,
      name: "Korea Advanced Institute of Science and Technology",
      location: "Daejeon",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      overview: "KAIST is a world-renowned research university specializing in science, engineering, and technology with cutting-edge facilities.",
      courses: ["Mechanical Engineering", "Electrical Engineering", "Computer Science", "Physics", "Chemistry"],
      fees: {
        undergraduate: "$4,000 - $6,000/year",
        graduate: "$5,000 - $7,000/year",
        living: "$7,000 - $10,000/year"
      },
      placement: {
        rate: 98,
        avgSalary: "$52,000",
        topCompanies: ["Samsung Electronics", "LG Electronics", "SK Hynix", "Hyundai Motor", "Kia"]
      },
      rating: 4.9,
      students: 12000
    },
    {
      id: 3,
      name: "Yonsei University",
      location: "Seoul",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      overview: "Yonsei University is one of Korea's oldest and most prestigious universities, offering comprehensive education in various fields.",
      courses: ["International Studies", "Economics", "Medicine", "Engineering", "Liberal Arts"],
      fees: {
        undergraduate: "$3,500 - $5,500/year",
        graduate: "$4,500 - $6,500/year",
        living: "$8,500 - $12,500/year"
      },
      placement: {
        rate: 92,
        avgSalary: "$42,000",
        topCompanies: ["Samsung", "LG", "Hyundai", "SK Group", "CJ Group"]
      },
      rating: 4.7,
      students: 32000
    },
    {
      id: 4,
      name: "Korea University",
      location: "Seoul",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      overview: "Korea University is known for its strong programs in business, law, and humanities, with a rich history and tradition.",
      courses: ["Business Administration", "Law", "Economics", "Engineering", "Liberal Arts"],
      fees: {
        undergraduate: "$3,200 - $5,200/year",
        graduate: "$4,200 - $6,200/year",
        living: "$8,000 - $12,000/year"
      },
      placement: {
        rate: 90,
        avgSalary: "$40,000",
        topCompanies: ["Samsung", "LG", "Hyundai", "SK Group", "Lotte Group"]
      },
      rating: 4.6,
      students: 30000
    },
    {
      id: 5,
      name: "Sungkyunkwan University",
      location: "Seoul",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      overview: "SKKU is a leading private university with strong partnerships with Samsung Group, offering innovative programs.",
      courses: ["Business Administration", "Engineering", "Medicine", "Arts", "Social Sciences"],
      fees: {
        undergraduate: "$3,800 - $5,800/year",
        graduate: "$4,800 - $6,800/year",
        living: "$8,500 - $12,500/year"
      },
      placement: {
        rate: 93,
        avgSalary: "$44,000",
        topCompanies: ["Samsung", "Samsung Electronics", "Samsung C&T", "Cheil Worldwide", "Samsung Life"]
      },
      rating: 4.7,
      students: 25000
    },
    {
      id: 6,
      name: "Hanyang University",
      location: "Seoul",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      overview: "Hanyang University is renowned for its engineering programs and practical approach to education with industry connections.",
      courses: ["Civil Engineering", "Mechanical Engineering", "Architecture", "Business", "Medicine"],
      fees: {
        undergraduate: "$3,000 - $5,000/year",
        graduate: "$4,000 - $6,000/year",
        living: "$7,500 - $11,500/year"
      },
      placement: {
        rate: 89,
        avgSalary: "$38,000",
        topCompanies: ["Hyundai", "Kia", "LG", "Samsung", "SK Group"]
      },
      rating: 4.5,
      students: 28000
    }
  ];

  const filteredUniversities = universities.filter(university => {
    const matchesSearch = university.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         university.overview.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || locationFilter === "all" || university.location === locationFilter;
    const matchesCourse = !courseFilter || courseFilter === "all" || university.courses.some(course => 
      course.toLowerCase().includes(courseFilter.toLowerCase())
    );
    
    return matchesSearch && matchesLocation && matchesCourse;
  });

  const locations = [...new Set(universities.map(u => u.location))];
  const allCourses = [...new Set(universities.flatMap(u => u.courses))];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our University 
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Discover top universities, explore programs, and find the perfect fit for your academic journey
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search universities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={courseFilter} onValueChange={setCourseFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Courses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {allCourses.map(course => (
                  <SelectItem key={course} value={course}>{course}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              onClick={() => {
                setSearchTerm("");
                setLocationFilter("all");
                setCourseFilter("all");
              }}
              variant="outline"
              className="w-full"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-muted-foreground">
          Showing {filteredUniversities.length} of {universities.length} universities
        </p>
      </div>

      {/* University Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredUniversities.length > 0 ? (
          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {filteredUniversities.map((university) => (
                  <CarouselItem key={university.id} className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
                      {/* University Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={university.image}
                          alt={university.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-semibold">{university.rating}</span>
                        </div>
                      </div>

                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-xl mb-2">{university.name}</CardTitle>
                            <div className="flex items-center gap-2 text-muted-foreground mb-2">
                              <MapPin className="h-4 w-4" />
                              <span className="text-sm">{university.location}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                <span>{university.students.toLocaleString()}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <GraduationCap className="h-4 w-4" />
                                <span>{university.courses.length} programs</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        {/* Overview */}
                        <div>
                          <h4 className="font-semibold mb-2">Overview</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {university.overview}
                          </p>
                        </div>

                        {/* Courses */}
                        <div>
                          <h4 className="font-semibold mb-2">Available Programs</h4>
                          <div className="flex flex-wrap gap-2">
                            {university.courses.slice(0, 4).map((course, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {course}
                              </Badge>
                            ))}
                            {university.courses.length > 4 && (
                              <Badge variant="outline" className="text-xs">
                                +{university.courses.length - 4} more
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Fees */}
                        <div>
                          <h4 className="font-semibold mb-2">Fee Structure</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3 text-green-600" />
                              <span className="text-muted-foreground">Undergraduate:</span>
                              <span className="font-medium">{university.fees.undergraduate}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3 text-blue-600" />
                              <span className="text-muted-foreground">Graduate:</span>
                              <span className="font-medium">{university.fees.graduate}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3 text-purple-600" />
                              <span className="text-muted-foreground">Living:</span>
                              <span className="font-medium">{university.fees.living}</span>
                            </div>
                          </div>
                        </div>

                        {/* Placement Data */}
                        <div>
                          <h4 className="font-semibold mb-2">Placement Report</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                            <div className="text-center p-3 bg-green-50 rounded-lg">
                              <div className="text-2xl font-bold text-green-600">{university.placement.rate}%</div>
                              <div className="text-muted-foreground">Placement Rate</div>
                            </div>
                            <div className="text-center p-3 bg-blue-50 rounded-lg">
                              <div className="text-lg font-bold text-blue-600">{university.placement.avgSalary}</div>
                              <div className="text-muted-foreground">Avg. Salary</div>
                            </div>
                            <div className="text-center p-3 bg-purple-50 rounded-lg">
                              <div className="text-lg font-bold text-purple-600">{university.placement.topCompanies.length}</div>
                              <div className="text-muted-foreground">Top Recruiters</div>
                            </div>
                          </div>
                          <div className="mt-2">
                            <p className="text-xs text-muted-foreground mb-1">Top Companies:</p>
                            <div className="flex flex-wrap gap-1">
                              {university.placement.topCompanies.slice(0, 3).map((company, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {company}
                                </Badge>
                              ))}
                              {university.placement.topCompanies.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{university.placement.topCompanies.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Apply Button */}
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                          Apply Now
                        </Button>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              {/* Navigation Arrows */}
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
            
            {/* Mobile Swipe Instructions */}
            <div className="text-center mt-6 md:hidden">
              <p className="text-sm text-muted-foreground">
                👆 Swipe left or right to explore more universities
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No universities found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters
            </p>
          </div>
        )}
      </div>

      {/* Short-term Programs Section */}
      <div id="short-term" className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Short-term Programs
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Accelerate your career with intensive short-term programs designed for working professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Korean Language Intensive */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Korean Language Program"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  3 Months
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl mb-2">Korean Language Intensive</CardTitle>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Flexible Start Dates</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Master Korean language skills through intensive immersion programs at top Korean universities.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Beginner to Advanced</Badge>
                  <Badge variant="secondary" className="text-xs">Cultural Activities</Badge>
                  <Badge variant="secondary" className="text-xs">Certificate</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">$2,500 - $4,000</span>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Business & Technology */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Business & Technology Program"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  6 Months
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl mb-2">Business & Technology</CardTitle>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Quarterly Intakes</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Explore Korean business practices and cutting-edge technology through specialized short-term courses.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Business Strategy</Badge>
                  <Badge variant="secondary" className="text-xs">Digital Innovation</Badge>
                  <Badge variant="secondary" className="text-xs">Networking</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">$4,000 - $6,000</span>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Cultural Exchange */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Cultural Exchange Program"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  1-2 Months
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl mb-2">Cultural Exchange</CardTitle>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Summer/Winter</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Immerse yourself in Korean culture through traditional arts, cuisine, and social activities.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Traditional Arts</Badge>
                  <Badge variant="secondary" className="text-xs">Korean Cuisine</Badge>
                  <Badge variant="secondary" className="text-xs">Cultural Tours</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">$1,500 - $3,000</span>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Internship Programs Section */}
      <div id="internships" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Internship Programs
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Gain real-world experience at leading Korean companies and startups
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Corporate Internships */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Corporate Internships"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  3-6 Months
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl mb-2">Corporate Internships</CardTitle>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span className="text-sm">Major Corporations</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Work with industry leaders like Samsung, LG, Hyundai, and SK Group in various departments.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Engineering</Badge>
                  <Badge variant="secondary" className="text-xs">Marketing</Badge>
                  <Badge variant="secondary" className="text-xs">Finance</Badge>
                  <Badge variant="secondary" className="text-xs">HR</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">3-6 months</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stipend:</span>
                    <span className="font-medium">$800 - $1,500/month</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium">Seoul, Busan, Daejeon</span>
                  </div>
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Apply for Internship
                </Button>
              </CardContent>
            </Card>

            {/* Startup Internships */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Startup Internships"
                  className="w-full h-full object-visible"
                />
                <div className="absolute top-4 right-4 bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  2-4 Months
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl mb-2">Startup Internships</CardTitle>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span className="text-sm">Innovative Startups</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Join dynamic Korean startups in tech, fintech, and creative industries for hands-on experience.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Tech</Badge>
                  <Badge variant="secondary" className="text-xs">Fintech</Badge>
                  <Badge variant="secondary" className="text-xs">Creative</Badge>
                  <Badge variant="secondary" className="text-xs">E-commerce</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">2-4 months</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stipend:</span>
                    <span className="font-medium">$500 - $1,200/month</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium">Seoul, Pangyo</span>
                  </div>
                </div>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  Apply for Internship
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityCatalog;
