import { QuestionType } from "@/types";

const QuestionData: QuestionType[] = [
    // Course ID 1 - React
    {
        questionId: 1,
        courseId: 1,
        question: "What is the primary purpose of React?",
        answers: ["Managing database", "Building user interface", "Compiling JavaScript", "Creating backend servers"],
        rightAnswer: "Building user interface"
    },
    {
        questionId: 2,
        courseId: 1,
        question: "Which method is commonly used to render a list of elements in React?",
        answers: ["reduce()", "find()", "map()", "forEach()"],
        rightAnswer: "map()"
    },
    {
        questionId: 3,
        courseId: 1,
        question: "Why does React require a key prop when rendering lists of elements?",
        answers: ["To identify elements between renders", "To prevent JavaScript errors", "To create unique CSS classes", "To style each element"],
        rightAnswer: "To identify elements between renders"
    },
    {
        questionId: 4,
        courseId: 1,
        question: "What happens when you call a state setter returned by useState?",
        answers: ["The state becomes a global variable", "The component is permanently destroyed", "The entire browser page reloads", "The component is scheduled to re-render"],
        rightAnswer: "The component is scheduled to re-render"
    },
    {
        questionId: 5,
        courseId: 1,
        question: "Which statement about props in React is correct?",
        answers: ["Props are used to pass data between components", "Props can only return strings", "Props are used to manage databases", "Props automatically update the state"],
        rightAnswer: "Props are used to pass data between components"
    },

    // Course ID 2 - Node.js, Express.js & MongoDB
    {
        questionId: 6,
        courseId: 2,
        question: "What is Node.js primarily used for?",
        answers: ["Building database schemas", "Running JavaScript outside the browser", "Styling web pages", "Designing user interfaces"],
        rightAnswer: "Running JavaScript outside the browser"
    },
    {
        questionId: 7,
        courseId: 2,
        question: "What is the main purpose of Express.js?",
        answers: ["Managing frontend state", "Creating and managing web servers and APIs", "Writing SQL queries", "Compiling JavaScript code"],
        rightAnswer: "Creating and managing web servers and APIs"
    },
    {
        questionId: 8,
        courseId: 2,
        question: "Which HTTP method is commonly used to retrieve data from a REST API?",
        answers: ["POST", "DELETE", "GET", "PATCH"],
        rightAnswer: "GET"
    },
    {
        questionId: 9,
        courseId: 2,
        question: "What is Mongoose used for in a Node.js application?",
        answers: ["Styling HTML elements", "Connecting and interacting with MongoDB using schemas and models", "Managing HTTP requests", "Handling frontend routing"],
        rightAnswer: "Connecting and interacting with MongoDB using schemas and models"
    },
    {
        questionId: 10,
        courseId: 2,
        question: "What is the purpose of middleware in Express.js?",
        answers: ["To execute code during the request-response cycle", "To create database tables", "To compile JavaScript files", "To design application interfaces"],
        rightAnswer: "To execute code during the request-response cycle"
    },

    // Course ID 3 - Python Fundamentals
    {
        questionId: 11,
        courseId: 3,
        question: "Which of the following is used to define a function in Python?",
        answers: ["function", "define", "def", "func"],
        rightAnswer: "def"
    },
    {
        questionId: 12,
        courseId: 3,
        question: "Which data structure is used to store multiple key-value pairs in Python?",
        answers: ["List", "Tuple", "Dictionary", "Set"],
        rightAnswer: "Dictionary"
    },
    {
        questionId: 13,
        courseId: 3,
        question: "Which statement is used to handle exceptions in Python?",
        answers: ["if-else", "try-except", "for-while", "switch-case"],
        rightAnswer: "try-except"
    },
    {
        questionId: 14,
        courseId: 3,
        question: "Which keyword is used to iterate over a sequence in Python?",
        answers: ["repeat", "foreach", "loop", "for"],
        rightAnswer: "for"
    },
    {
        questionId: 15,
        courseId: 3,
        question: "What is the result of len([10, 20, 30, 40]) in Python?",
        answers: ["3", "4", "5", "40"],
        rightAnswer: "4"
    }
];

export default QuestionData;