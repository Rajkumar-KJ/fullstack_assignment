export const courses = [
  {
    id: 1,
    title: "React for Beginners",
    description: "Learn React from scratch",
    progress: 40,
    modules: [
      {
        id: 101,
        title: "Introduction",
        lessons: [
          { id: 201, title: "Welcome", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: 202, title: "JSX Basics", videoUrl: "https://www.w3schools.com/html/movie.mp4" },
        ],
        quiz: {
          questions: [
            {
              id: 301,
              questionText: "What is JSX?",
              options: ["A function", "JS Syntax Extension", "CSS tool", "DB"],
              correctAnswer: "JS Syntax Extension",
            },
          ],
        },
      },
    ],
  },
];
