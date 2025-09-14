# EJS Blog App

This project is a simple blogging application built using Node.js, Express, and EJS. It allows users to add, view, and edit blog posts.

## Project Structure

```
ejs-blog-app
├── src
│   ├── index.js          # Entry point of the application
│   ├── routes
│   │   ├── blog.js       # Routes for handling blog-related actions
│   │   └── index.js      # Main routes setup
│   ├── views
│   │   ├── add-blog.ejs  # EJS template for adding a new blog post
│   │   ├── all-blogs.ejs  # EJS template for displaying all blog posts
│   │   └── partials
│   │       ├── header.ejs # Header partial for EJS templates
│   │       └── footer.ejs # Footer partial for EJS templates
│   └── models
│       └── blog.js       # Blog model definition and methods
├── public
│   └── styles.css        # CSS styles for the application
├── package.json          # npm configuration file
└── README.md             # Project documentation
```

## Features

- Add new blog posts
- View all blog posts
- Edit existing blog posts

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd ejs-blog-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```

2. Open your browser and go to `http://localhost:3000` to access the application.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.