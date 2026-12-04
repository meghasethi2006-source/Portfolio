# Portfolio Project: Viva Notes

This version uses plain HTML, CSS, and JavaScript for the page, Node.js for the server, and MySQL for contact messages.

## Topic map

| Topic | File and use |
| --- | --- |
| HTML structure, links, sections, and form | `index.html` contains the portfolio and contact fields. |
| External CSS and responsive design | `style.css` styles the page and stacks its columns on smaller screens. |
| JavaScript and DOM | `script.js` updates the footer year and displays the contact result. |
| Node.js HTTP server | `server.js` serves the website files and handles the contact form route. |
| npm start command | `package.json` maps `npm start` to `node server.js`. |
| MySQL connection | `server.js` reads the `MYSQL_*` environment variables and creates a connection pool. |
| SQL table and CRUD | `database.sql` creates the contact table and shows insert, select, update, and delete queries. |
| SQL parameter placeholders | `server.js` inserts values with `?` placeholders to keep form input separate from SQL code. |

## Contact request flow

1. The browser requests the homepage from Node at `/`.
2. Node reads and returns `index.html`; the browser then requests `style.css` and `script.js`.
3. The visitor submits the contact form with HTTP POST to `/contact/`.
4. Node reads the form fields and checks that they are filled in and the email looks valid.
5. The server sends an SQL `INSERT` query through `mysql2` to MySQL.
6. Node redirects back to the page with a status value. JavaScript displays the result.

## Viva questions

1. **What is HTML?** The markup language that defines web page structure.
2. **What is CSS?** The language that controls the appearance and layout of a page.
3. **What is JavaScript?** A programming language that adds behavior to a web page.
4. **What is the DOM?** The browser's object representation of the HTML page.
5. **What is a CSS media query?** A rule that applies styles only under conditions such as a small screen width.
6. **What is a client?** The browser or program that sends a request to a server.
7. **What is a server?** A program that receives requests and sends responses.
8. **What is Node.js?** A runtime that lets JavaScript run outside the browser.
9. **What does `npm start` do here?** It runs the `start` command defined in `package.json`.
10. **What is an HTTP route?** A URL path that the server handles in a particular way.
11. **What is the difference between GET and POST?** GET asks for a resource; POST sends data to the server.
12. **What is a form body?** The data fields a browser sends when a form is submitted.
13. **What is MySQL?** A relational database that stores information in tables.
14. **What is SQL?** A language for creating and changing database data.
15. **What does CRUD stand for?** Create, Read, Update, and Delete.
16. **What does `mysql2` do?** It lets the Node server send queries to MySQL.
17. **Why use `?` in the INSERT query?** It keeps submitted values separate from the SQL command.
18. **What is JSON?** A text format commonly used to exchange structured data.
19. **What is an environment variable?** A value provided outside the source code, such as a database password.
20. **What is the difference between HTTP and HTTPS?** HTTPS encrypts data sent between browser and server.
