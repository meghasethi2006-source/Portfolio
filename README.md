# Megha Sethi | Portfolio

A small portfolio website served by Node.js. The contact form saves messages to MySQL with the `mysql2` package.

## Start the project

1. Install Node.js and MySQL Server. Start the MySQL service.
2. Open PowerShell in this project folder and install the Node package:

   ```powershell
   npm install
   ```

3. Open MySQL Workbench, connect to your local server, open a query tab, and execute the commands in `database.sql`. This creates `portfolio_db` and its `contact_messages` table.
4. In PowerShell, set the connection settings. Replace the password with your own MySQL password:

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

6. Open `http://localhost:3000/`. Keep the terminal open while using the site.

If port 3000 is already in use, run `$env:PORT = "3001"` before `npm start` and open `http://localhost:3001/` instead.

If MySQL is not running, the page still opens, but the contact form cannot save messages. The server prints a message in the terminal if the database connection fails.

## Main files

- `index.html`: page content and contact form
- `style.css`: page layout and responsive styles
- `script.js`: footer year and form status message
- `server.js`: Node HTTP routes and MySQL insert
- `database.sql`: database/table setup and SQL examples
- `package.json`: `npm start` command and `mysql2` dependency
