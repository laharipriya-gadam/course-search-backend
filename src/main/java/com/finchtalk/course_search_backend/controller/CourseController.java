package com.finchtalk.course_search_backend.controller;

import com.finchtalk.course_search_backend.model.Course;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    // STATIC COURSE DATA

    List<Course> courses = Arrays.asList(

            new Course(
                    "React Fundamentals",
                    "Frontend Development",
                    "Beginner",
                    "4 Weeks",
                    "Learn React basics, components, props, and state.",
                    "Frontend Developers"
            ),

            new Course(
                    "Cloud Fundamentals",
                    "Cloud Computing",
                    "Intermediate",
                    "6 Weeks",
                    "Learn cloud concepts and deployment.",
                    "Cloud Engineers"
            ),

            new Course(
                    "Java Spring Boot Basics",
                    "Backend Development",
                    "Intermediate",
                    "5 Weeks",
                    "Build REST APIs using Spring Boot.",
                    "Java Developers"
            ),

            new Course(
                    "Python for AI",
                    "Artificial Intelligence",
                    "Beginner",
                    "8 Weeks",
                    "Learn Python and AI concepts.",
                    "AI Learners"
            )
    );

    // SEARCH COURSE API

    @GetMapping("/search")
    public List<Course> searchCourse(
            @RequestParam String keyword) {

        return courses.stream()

                .filter(course ->

                        course.getCourseName()
                                .toLowerCase()
                                .contains(keyword.toLowerCase())

                                ||

                                course.getCategory()
                                        .toLowerCase()
                                        .contains(keyword.toLowerCase())
                )

                .toList();
    }

    // GET ALL COURSES API

    @GetMapping("/all")
    public List<Course> getAllCourses() {

        return courses;
    }
}