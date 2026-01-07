# Admin & User Portal

A modern web application built with React, Vite, and TypeScript featuring separate admin and user interfaces with seamless design and aesthetic styling.

## Features

### Admin Portal

- **User Management**: Full CRUD operations for users

  - Add, edit, and delete users
  - User avatars from ui-avatars.com
  - View user details (name, email, phone, website)

- **Product Management**: Full CRUD operations for products
  - Add, edit, and delete products
  - Categorized products
  - Product pricing and descriptions

### User Portal

- **Product Browsing**: View all available products

  - Filter products by category
  - Beautiful card-based layout
  - Smooth animations and transitions

- **Product Details**: Click on any product to view details
  - Full product information
  - Related products suggestions
  - Responsive design

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **React Router** - Navigation
- **JSONPlaceholder API** - Mock data source
- **UI Avatars** - User avatar generation

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── layouts/
│   ├── AdminLayout.tsx      # Admin layout with navigation
│   ├── AdminLayout.css
│   ├── UserLayout.tsx       # User layout with header/footer
│   └── UserLayout.css
├── pages/
│   ├── admin/
│   │   ├── AdminUsers.tsx   # User management page
│   │   ├── AdminUsers.css
│   │   ├── AdminProducts.tsx # Product management page
│   │   └── AdminProducts.css
│   └── user/
│       ├── UserProducts.tsx  # Product listing page
│       ├── UserProducts.css
│       ├── ProductDetail.tsx # Product detail page
│       └── ProductDetail.css
├── App.tsx                   # Main app with routing
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## Routes

- `/` - Redirects to `/user`
- `/user` - User product listing page
- `/user/product/:id` - Product detail page
- `/admin` - Redirects to `/admin/users`
- `/admin/users` - Admin user management
- `/admin/products` - Admin product management

## Design Features

- **Gradient Backgrounds**: Beautiful purple gradient theme
- **Smooth Animations**: Fade-in, slide-in, and scale animations
- **Responsive Design**: Works on all screen sizes
- **Glassmorphism**: Modern frosted glass effects
- **Hover Effects**: Interactive cards and buttons
- **Color Scheme**:
  - Primary: Indigo (#6366f1)
  - Secondary: Pink (#ec4899)
  - Success: Green (#10b981)
  - Danger: Red (#ef4444)

## API Integration

The application uses:

- **JSONPlaceholder** (`https://jsonplaceholder.typicode.com/`) for user and product data
- **UI Avatars** (`https://ui-avatars.com/`) for generating user avatars

## Development

```bash
# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the application.

## Building

```bash
# Build for production
npm run build
```

The built files will be in the `dist` directory.

## License

MIT
