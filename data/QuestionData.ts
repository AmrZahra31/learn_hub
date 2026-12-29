
import { QuestionType } from "@/types";

const QuestionData: QuestionType[] = [
    {
        questionId:1,
        courseId: 1,
        question: "What is the primary purpose of React?",
        answers: ["Managing database", "Building user interface", "Compling javascript", "Creating backend servers"],
        rightAnswer:"Building user interface"
    },{
        questionId:2,
        courseId: 1,
        question: "Which method is commonly used to render a list of elements in React?",
        answers: ["reduce()", "find()", "map()", "forEach()"],
        rightAnswer:"map()"
    },{
        questionId:3,
        courseId: 1,
        question: "Why does React require a key prop when rendering lists of elements?",
        answers: ["To identify elements between renders", "to prevent javascript error", "to create unique CSS classes", "to style each element"],
        rightAnswer:"To identify elements between renders"
    },{
        questionId:4,
        courseId: 1,
        question: "What happens when you call a state setter returned by useState?",
        answers: ["the state becomes a global variable", "The component is premanently destroyed", "the entire browser page reload", "The Component is scheduled to re-render"],
        rightAnswer: "The Component is scheduled to re-render"
    },{
        questionId:5,
        courseId: 1,
        question: "Which statement about props in React is correct?",
        answers: ["Props are used to pass data between components", "Props Can only return string", "Compling javascript", "Creating backend servers"],
        rightAnswer:"Props are used to pass data between components"
    },
]

export default QuestionData