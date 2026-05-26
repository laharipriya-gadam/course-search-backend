# Finchtalk LMS Course Search Application

## Project Overview

This project is developed using React JS and Spring Boot.

The application allows users to search courses using keywords. The frontend communicates with backend REST APIs and displays JSON responses dynamically.

---

## Technologies Used

- React JS
- Spring Boot
- Java
- Axios
- Maven
- Postman

---

## Application Flow

User enters keyword  
↓  
React frontend sends API request  
↓  
Spring Boot backend searches static data  
↓  
Backend returns JSON response  
↓  
React displays course details

---

## Backend Run Steps

Run Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8082
```

---

## Frontend Run Steps

Run React frontend:

```bash
npm install
npm start
```

Frontend URL:

```text
http://localhost:3000
```

---

## API Endpoint

```text
http://localhost:8082/api/courses/search?keyword=react
```

---

## Sample JSON Response

```json
{
  "courseName": "React Fundamentals",
  "category": "Frontend Development",
  "level": "Beginner",
  "duration": "4 Weeks",
  "description": "Learn React basics, components, props, and state.",
  "recommendedFor": "Frontend Developers"
}
```

---

## Screenshots

### Frontend UI

![Frontend](screenshots/frontend.png)

### Postman API Testing

![Postman](screenshots/postman.png)

### Backend Running

![Backend](screenshots/backend.png)

---

## Learning Outcome

- React frontend development
- Spring Boot REST API development
- Frontend-backend integration
- JSON handling
- LMS feature implementation

---

## Future Enhancements

- Database integration
- User login
- Admin dashboard
- Course enrollment system