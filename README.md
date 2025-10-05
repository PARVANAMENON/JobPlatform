# WorkConnect - Manual Workers Platform

A LinkedIn-style platform connecting skilled manual workers with employers. Built with React, this platform allows employers to post job requirements and employees to showcase their skills.

## Features

### For Employers
- **Job Posting**: Create detailed job postings with requirements, salary, and skill specifications
- **Worker Discovery**: Browse skilled worker profiles with detailed skill information
- **Dashboard**: Track posted jobs, applications, and worker interactions
- **Advanced Filtering**: Search workers by skills, location, experience level, and more

### For Employees
- **Skill Profiles**: Create comprehensive skill profiles with experience, certifications, and tools
- **Job Browsing**: Search and apply to relevant job postings
- **Dashboard**: Track applications, profile views, and manage skills
- **Professional Networking**: Connect directly with employers

## Technology Stack

- **Frontend**: React 18
- **Routing**: React Router DOM
- **Styling**: CSS3 with modern design principles
- **Icons**: Font Awesome
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd manual-workers-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js                 # Navigation header
│   ├── Home.js                   # Landing page
│   ├── Login.js                  # Authentication
│   ├── EmployerDashboard.js      # Employer dashboard
│   ├── EmployeeDashboard.js      # Employee dashboard
│   ├── JobPosting.js             # Job creation form
│   ├── SkillProfile.js           # Skill profile creation
│   ├── JobListings.js            # Job browsing
│   ├── EmployeeSkills.js         # Worker profile browsing
│   └── *.css                     # Component styles
├── contexts/
│   └── AuthContext.js            # Authentication context
├── App.js                        # Main app component
├── App.css                       # Global styles
├── index.js                      # Entry point
└── index.css                     # Base styles
```

## Key Features

### Authentication System
- Role-based authentication (Employer/Employee)
- Persistent login state
- Protected routes

### Job Management
- Create detailed job postings
- Filter and search jobs
- Apply to jobs
- Track applications

### Skill Management
- Create comprehensive skill profiles
- Add certifications and tools
- Set hourly rates and availability
- Experience level indicators

### User Experience
- Responsive design for all devices
- Modern, clean interface
- Intuitive navigation
- Real-time filtering and search

## Usage

### For Employers
1. Sign up as an employer
2. Post job requirements with detailed descriptions
3. Browse worker profiles and contact skilled professionals
4. Manage job postings from the dashboard

### For Employees
1. Sign up as a skilled worker
2. Create detailed skill profiles showcasing expertise
3. Browse job opportunities and apply
4. Manage skills and track applications

## Customization

The platform is built with modularity in mind. You can easily:
- Add new skill categories
- Modify the job posting form
- Customize the user interface
- Add new features

## Future Enhancements

- Real-time messaging between employers and workers
- Rating and review system
- Payment integration
- Mobile app development
- Advanced matching algorithms
- Notification system

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.
