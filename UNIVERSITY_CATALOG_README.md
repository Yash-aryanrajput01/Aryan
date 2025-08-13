# Korean University Catalog Feature

## Overview
This feature adds a comprehensive Korean University Catalog page to the Indo-Korea Connect website. When users click the "Search for Degree Programs" button in the study section, they are taken to a new page showcasing various Korean universities.

## Features

### 1. University Information Display
Each university card shows:
- **University Image**: High-quality campus photos
- **Basic Info**: Name, location, student count, rating
- **Overview**: Detailed description of the university
- **Available Programs**: List of courses offered
- **Fee Structure**: Undergraduate, graduate, and living costs
- **Placement Data**: Employment rate, average salary, top recruiting companies
- **Apply Button**: Direct application access

### 2. Search and Filtering
- **Search Bar**: Search by university name or description
- **Location Filter**: Filter by city (Seoul, Daejeon, etc.)
- **Course Filter**: Filter by specific programs
- **Clear Filters**: Reset all search criteria

### 3. Responsive Design
- Mobile-first approach
- Grid layout adapts to screen size
- Sticky search bar for easy access
- Optimized for all device types

## Technical Implementation

### Files Created/Modified
1. **`src/pages/UniversityCatalog.tsx`** - Main catalog page component
2. **`src/App.tsx`** - Added new route `/university-catalog`
3. **`src/components/SectionsTemplate.tsx`** - Added navigation to catalog
4. **`src/index.css`** - Added missing utility classes

### Dependencies Used
- React Router for navigation
- Shadcn/ui components (Card, Button, Badge, Input, Select)
- Lucide React icons
- Tailwind CSS for styling

### Data Structure
```typescript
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
```

## Sample Universities Included
1. **Seoul National University** - Korea's most prestigious university
2. **KAIST** - Advanced science and technology institute
3. **Yonsei University** - One of Korea's oldest universities
4. **Korea University** - Strong business and law programs
5. **Sungkyunkwan University** - Samsung Group partnership
6. **Hanyang University** - Engineering-focused institution

## Usage

### For Users
1. Navigate to the study section on the homepage
2. Click "Search for Degree Programs" button
3. Browse universities using search and filters
4. View detailed information for each university
5. Click "Apply Now" to proceed with application

### For Developers
1. Add new universities to the `universities` array
2. Modify the `University` interface if needed
3. Update CSS classes in `index.css` for custom styling
4. Add new routes in `App.tsx` for additional features

## Future Enhancements
- Integration with actual university APIs
- Application form implementation
- User authentication and saved favorites
- Comparison tools between universities
- Scholarship information
- Student testimonials and reviews

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design works on all screen sizes

## Performance Notes
- Images are loaded from Unsplash (consider local hosting for production)
- Lazy loading could be implemented for large catalogs
- Search filtering is client-side for fast response
- Minimal bundle size impact with existing dependencies

