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

       // Course ID 2 - Python for Data Science
       {
        questionId: 6,
        courseId: 2,
        question: "Which Python library is widely used for numerical computing and working with arrays?",
        answers: ["Matplotlib", "NumPy", "Seaborn", "Flask"],
        rightAnswer: "NumPy"
    },
    {
        questionId: 7,
        courseId: 2,
        question: "What is the primary purpose of the Pandas library?",
        answers: ["Building web applications", "Data manipulation and analysis", "Creating user interfaces", "Managing databases"],
        rightAnswer: "Data manipulation and analysis"
    },
    {
        questionId: 8,
        courseId: 2,
        question: "Which Pandas function is used to read a CSV file?",
        answers: ["read_excel()", "load_csv()", "read_csv()", "open_csv()"],
        rightAnswer: "read_csv()"
    },
    {
        questionId: 9,
        courseId: 2,
        question: "Which Python library is commonly used to create data visualizations?",
        answers: ["Matplotlib", "NumPy", "Requests", "OS"],
        rightAnswer: "Matplotlib"
    },
    {
        questionId: 10,
        courseId: 2,
        question: "What is the purpose of handling missing values in a dataset?",
        answers: ["To increase file size", "To improve data quality before analysis", "To delete all columns", "To convert Python into SQL"],
        rightAnswer: "To improve data quality before analysis"
    },

    // Course ID 3 - Mastering UI/UX Design
    {
        questionId: 11,
        courseId: 3,
        question: "What is the main difference between UI and UX design?",
        answers: ["UI focuses on visual interfaces, while UX focuses on the overall user experience", "UI focuses on databases, while UX focuses on servers", "Both terms have exactly the same meaning", "UX focuses only on colors and typography"],
        rightAnswer: "UI focuses on visual interfaces, while UX focuses on the overall user experience"
    },
    {
        questionId: 12,
        courseId: 3,
        question: "What is the primary purpose of wireframes in UI/UX design?",
        answers: ["To write application code", "To define the basic structure and layout of a page", "To create database relationships", "To optimize website performance"],
        rightAnswer: "To define the basic structure and layout of a page"
    },
    {
        questionId: 13,
        courseId: 3,
        question: "What is a user persona in UX design?",
        answers: ["A programming language", "A fictional representation of a target user based on research", "A website color palette", "A type of database"],
        rightAnswer: "A fictional representation of a target user based on research"
    },
    {
        questionId: 14,
        courseId: 3,
        question: "What is the main goal of usability testing?",
        answers: ["To test server performance", "To evaluate how easily users interact with a product", "To measure code complexity", "To check database security"],
        rightAnswer: "To evaluate how easily users interact with a product"
    },
    {
        questionId: 15,
        courseId: 3,
        question: "Which principle helps create a clear visual hierarchy in UI design?",
        answers: ["Using the same font size everywhere", "Ignoring alignment", "Using contrast, size, and spacing", "Adding as many colors as possible"],
        rightAnswer: "Using contrast, size, and spacing"
    }
];

export default QuestionData;