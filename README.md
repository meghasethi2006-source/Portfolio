# Megha Sethi | Portfolio

A responsive personal portfolio website built using HTML, CSS, JavaScript, Node.js, and MySQL.

The website showcases my technical skills, academic background, projects, and certifications. It includes a backend-powered contact form that stores submitted messages in a MySQL database.

## Tech Stack

- Frontend: HTML5, CSS3, JavaScript
- Backend: Node.js
- Database: MySQL
- Database Driver: mysql2

## Start the Project

1. Install Node.js and MySQL Server. Start the MySQL service.
2. Open PowerShell in the project folder and install dependencies:

   ```powershell
   npm install
   ```

3. Open MySQL Workbench, connect to your local server, and execute the commands in `database.sql`. This creates `portfolio_db` and its `contact_messages` table.

4. In PowerShell, configure your database connection. Replace the password with your own MySQL password:

   ```powershell
   $env:MYSQL_DATABASE = "portfolio_db"
   $env:MYSQL_USER = "root"
   $env:MYSQL_PASSWORD = "your_mysql_password"
   $env:MYSQL_HOST = "127.0.0.1"
   $env:PORT = "3000"
   ```

5. Start the website:

   ```powershell
   npm start
   ```

6. Open `http://localhost:3000/` in your browser. Keep the terminal open while using the site.

If port 3000 is already in use, run `$env:PORT = "3001"` before `npm start` and open `http://localhost:3001/` instead.

**Note:** If MySQL is not running, the page can still open, but the contact form cannot save messages. The server prints a message in the terminal if the database connection fails.

## Main Files

- `index.html` – Page content and contact form
- `style.css` – Page layout and responsive styles
- `script.js` – Footer year and form status message
- `server.js` – Node.js HTTP routes and MySQL insert
- `database.sql` – Database/table setup and SQL examples
- `package.json` – Start command and mysql2 dependency
- `package-lock.json` – Dependency version lockfile
