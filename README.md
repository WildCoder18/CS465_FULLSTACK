## Architecture
## Functionality
## Testing
## Reflection

Technologies Used

Node.js

Express

MongoDB

Mongoose

JavaScript

JSON

RESTful APIs

Authentication with Passport


Key Features

Customer-facing travel data interface

Administrative content management

Secure login authentication

Protected API endpoints

JSON-based frontend/backend communication

## CS 465 Module Eight Journal Reflection

CS 465 – Full Stack Web Application
Module Eight Journal Reflection
Architecture

In this full stack project, I worked with multiple types of frontend development, including Express-rendered HTML, JavaScript, and a single-page application (SPA). The Express HTML approach used server-side rendering, where routes returned fully rendered pages. This method was straightforward and tightly connected to backend routes. In contrast, the SPA relied heavily on JavaScript to dynamically update the user interface without reloading the page. The SPA felt more modern and responsive, since it allowed data to be fetched asynchronously and displayed instantly through API calls. Comparing the two approaches helped me understand the trade-offs between simplicity and user experience, as well as how frontend architecture impacts performance and maintainability.

The backend used a NoSQL MongoDB database because of its flexibility and scalability. MongoDB stores data in JSON-like documents, which aligns naturally with JavaScript and Node.js. This made it easier to structure, retrieve, and manipulate data without rigid table schemas. Since the application involved dynamic data and evolving features, MongoDB allowed me to modify document structures without redesigning a relational schema. This flexibility made development more efficient and better suited for a modern web application.

Functionality

JSON differs from JavaScript in that JSON is strictly a data format, while JavaScript is a full programming language. JSON is used to structure and transmit data between the frontend and backend. In my application, the backend returned data in JSON format through API endpoints, and the frontend consumed that data to dynamically update the user interface. JSON served as the bridge that connected client-side JavaScript with server-side logic and database operations.

Throughout the full stack process, I refactored code multiple times to improve efficiency and readability. For example, I consolidated repeated database queries into reusable service functions and separated route logic from controller logic to improve organization. I also reused UI components within the SPA to reduce duplication and make updates easier. The benefits of reusable UI components include improved consistency, easier maintenance, reduced bugs, and faster feature expansion. Refactoring allowed me to improve performance and write cleaner, more maintainable code.

Testing

In a full stack application, methods, endpoints, and security layers all play critical roles in functionality and testing. HTTP methods such as GET, POST, PUT, and DELETE define how the client interacts with server endpoints. Each endpoint must be tested to ensure it correctly handles requests, validates input, and returns the appropriate response. Testing became more complex after adding authentication and security layers, since protected routes required valid credentials and token verification.

With secure admin login authentication implemented, I had to ensure that only authorized users could access administrative endpoints. This required testing both successful and failed authentication scenarios. I learned that security adds additional considerations for API testing, such as validating tokens, preventing unauthorized access, and handling error responses properly. Understanding how endpoints, methods, and authentication work together strengthened my understanding of full stack architecture.

Reflection

This course has significantly helped me progress toward my professional goal of becoming a software developer. I developed stronger skills in full stack architecture, API development, database integration, and authentication security. I gained hands-on experience building a complete web application from frontend interface to backend database and security implementation.

I improved my ability to structure applications using separation of concerns, refactor code for maintainability, and implement secure login authentication. I also strengthened my understanding of RESTful API design and JSON-based communication between systems. Completing this project increased my confidence in developing real-world applications and made me a more marketable candidate in the software development field.
