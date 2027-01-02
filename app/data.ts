export const profile = {
  name: "Sasmitha Liyanage",
  role: "Full Stack Developer",
  study: "Computer Science Undergraduate",
  location: "Based in Sri Lanka",
  intro: "I turn ideas into working software.",
  email: "sasmithaliyanage@gmail.com",
  github: "https://github.com/SasmithaLiyanage",
  linkedin: "https://www.linkedin.com/in/sasmitha-liyanage-a58068202",
  holopin: "https://holopin.io/@sasmithaliyanage",
  motto: "Minimal UI. Thoughtful code. Constant motion.",
  bio: "I’m a Computer Science undergraduate from Sri Lanka, building full-stack applications and exploring how software works beyond the interface.",
  contact: "Let’s build something",
  site: "https://sasmithaliyanage.github.io",
};

export const navigation = ["About", "Toolkit", "Work", "Journey"];

export const projects = [
  {
    id: "ceylonadvisor",
    name: "CeylonAdvisor",
    description: "A full-stack travel booking and partner management platform for Sri Lanka.",
    stack: ["React", "Spring Boot", "MongoDB", "Tailwind CSS"],
    url: profile.github + "/ceylonadvisor",
    detail: "Travelers can book stays, tables, cars and guides. Partners manage bookings and listings from a dedicated dashboard.",
  },
  {
    id: "pos-system",
    name: "Design Agency POS",
    description: "A point-of-sale and order management app for a graphic design agency.",
    stack: ["JavaScript", "React", "Vite"],
    url: profile.github + "/pos-system",
    detail: "The agency can follow client projects from order to checkout and review monthly revenue in one place.",
  },
  {
    id: "gym-management-system",
    name: "Gym Management System",
    description: "A web app for managing memberships, trainers and workout schedules.",
    stack: ["PHP", "MySQL", "JavaScript"],
    url: profile.github + "/gym-management-system",
    detail: "This academic project connects member registration and membership tracking with trainer assignments and weekly workouts.",
  },
  {
    id: "file-hierarchy",
    name: "File Hierarchy Generator",
    description: "A Windows tool that turns a short script into a project’s files and folders.",
    stack: ["C#", ".NET 8", "WinUI 3"],
    url: profile.github + "/File-Hierarchy-Generator-tool",
    detail: "Start with a template or write a structure from scratch. Preview the tree as you type, create it on disk or export a README.",
  },
];

export const architecture = [
  ["Frontend", "The interface sends a booking request."],
  ["Backend", "The server checks the booking details."],
  ["Database", "The database stores the reservation."],
];

export const learning = ["Cloud Engineering", "Machine Learning", "DevOps"];
export const toolkit = [
  ["Frontend", ["JavaScript", "TypeScript", "React", "HTML", "CSS", "Tailwind CSS"]],
  ["Backend", ["Java", "Spring Boot", "PHP", "Laravel", "Python", "C#", ".NET"]],
  ["Databases", ["MySQL", "MongoDB"]],
  ["Cloud & DevOps", ["AWS", "Docker", "Git", "GitHub", "Vercel", "PowerShell"]],
  ["Tools", ["Figma", "Postman", "VS Code", "Visual Studio", "IntelliJ IDEA"]],
] as const;
