# Muhammad Reyhan - Portfolio with CMS

A personal portfolio website built with Next.js and Bootstrap, showcasing skills in programming, and cybersecurity bug bounty. Now includes a CMS (Content Management System) for easy portfolio updates.

## Technologies Used

- **Framework**: [Next.js](https://nextjs.org/)
- **UI Framework**: [Bootstrap 5](https://getbootstrap.com/) with [React-Bootstrap](https://react-bootstrap.github.io/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Styling**: CSS with custom variables and theme
- **Deployment**: Optimized for deployment on [Vercel](https://vercel.com/)

## Features

- Responsive design for various device sizes
- Semi-dark mode with bright accent colors
- SEO optimization with proper metadata
- Intuitive and easy navigation
- Simple animations to enhance user experience
- **Admin CMS** for managing portfolio content:
  - Secure authentication system
  - CRUD operations for programming projects
  - CRUD operations for design projects
  - CRUD operations for certificates

## Page Structure

- **Home**: Brief introduction with hero section
- **About Me**: Information about education, organizational experience, and achievements
- **Skills**: Showcase of technical abilities with visual indicators
- **Works & Projects**: Gallery of completed projects
- **Certificates**: Carousel displaying earned certificates
- **Bug Hunting Journal**: Documentation of security explorations for learning purposes
- **Admin**: Content management system for the portfolio

## Running the Project

### Requirements

- Node.js 14.x or higher
- NPM 7.x or higher
- MongoDB database (local or MongoDB Atlas)

### Steps

1. Clone this repository
   ```bash
   git clone https://github.com/Gioxaa/portfolio.git
   cd portfolio
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables
   ```bash
   cp env.example .env.local
   ```
   Then edit `.env.local` with your MongoDB connection string and NextAuth secret

4. Run development server
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result

### Setting Up Admin Access

1. After setting up your MongoDB database and environment variables, visit:
   ```
   http://localhost:3000/api/setup
   ```
   
2. Send a POST request with the following JSON body (use tools like Postman):
   ```json
   {
     "username": "your_admin_username",
     "password": "your_secure_password"
   }
   ```

3. You can now log in at `/admin/login` with your credentials

## Deployment

This project is ready to be deployed to Vercel:

1. Push code to GitHub
2. Import project in Vercel
3. Set up the required environment variables in Vercel's project settings
4. Vercel will detect the Next.js configuration and automatically set up build settings

## Other Projects

Visit [GitHub](https://github.com/Gioxaa) to see my other projects.

## Contact

Feel free to reach out to me:

- Email: [reyhanmhd25@gmail.com](mailto:reyhanmhd25@gmail.com)
- LinkedIn: [muhammad-reyhan-gx](https://linkedin.com/in/muhammad-reyhan-gx)
- GitHub: [Gioxaa](https://github.com/Gioxaa)