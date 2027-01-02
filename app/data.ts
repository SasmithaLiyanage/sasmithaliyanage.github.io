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
    flow: "React booking form → Spring Boot API → MongoDB reservation",
    name: "CeylonAdvisor",
    description: "A full-stack travel booking and partner management platform for Sri Lanka.",
    stack: ["React", "Spring Boot", "MongoDB", "Tailwind CSS"],
    url: profile.github + "/ceylonadvisor",
    detail: "Travelers can book stays, tables, cars and guides. Partners manage bookings and listings from a dedicated dashboard.",
  },
  {
    id: "maths-lms",
    name: "Maths LMS",
    description: "A mobile-first learning platform for students studying mathematics in Grades 6–11.",
    stack: ["Next.js", "TypeScript", "Spring Boot", "Tailwind CSS"],
    detail: "Students can follow online and in-person classes, join live lessons and revisit study materials from their phones.",
    flow: "Choose a class → join a lesson → review materials",
  },
  {
    id: "cafe-pos",
    name: "CafeBrew",
    description: "A café point-of-sale system that connects checkout, stock tracking and sales reports.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    detail: "Cashiers can browse products by category and print receipts. Managers can track low stock and see which items sell best.",
    flow: "Order → checkout → inventory and sales reports",
  },
  {
    id: "shiftnet",
    name: "shiftNet",
    description: "A platform for employers and workers to coordinate hiring, shifts and attendance.",
    stack: ["React", "TypeScript", "Java", "PostgreSQL"],
    detail: "The platform connects job applications and invitations with shift scheduling, messaging and attendance tracking.",
    flow: "Job application → shift assignment → attendance",
  },
  {
    id: "signal-70",
    name: "Signal 70",
    description: "A team idea board styled like a 1970s radio terminal.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Web Audio API"],
    detail: "Team members can publish proposals, attach specifications and vote on ideas. A ranked feed helps the team choose what to build next.",
    flow: "Publish → discuss → vote",
  },
  {
    id: "institute-platform",
    name: "Institute Management System",
    description: "A multi-tenant platform for managing student enrolment, class schedules and monthly subscriptions.",
    stack: ["React", "PostgreSQL", "AWS S3", "Docker"],
    detail: "Separate services handle class enrolment, payments and resources. Role-based dashboards bring financial summaries together for each institution.",
    flow: "Registration → class enrolment → subscription tracking",
  },
  {
    id: "devos",
    name: "Devos",
    description: "A business website introducing software development services.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    detail: "The website uses a component-based React interface with Next.js routing and Tailwind CSS for styling.",
    flow: "Next.js page → React components → responsive layout",
  },
  {
    id: "pos-system",
    flow: "React order entry → checkout → monthly revenue view",
    name: "Design Agency POS",
    description: "A point-of-sale and order management app for a graphic design agency.",
    stack: ["JavaScript", "React", "Vite"],
    url: profile.github + "/pos-system",
    detail: "The agency can follow client projects from order to checkout and review monthly revenue in one place.",
  },
  {
    id: "gym-management-system",
    flow: "Member registration → PHP membership logic → MySQL records",
    name: "Gym Management System",
    description: "A web app for managing memberships, trainers and workout schedules.",
    stack: ["PHP", "MySQL", "JavaScript"],
    url: profile.github + "/gym-management-system",
    detail: "This academic project connects member registration and membership tracking with trainer assignments and weekly workouts.",
  },
  {
    id: "file-hierarchy",
    flow: "WinUI 3 editor → C# tree preview → file system or README",
    name: "File Hierarchy Generator",
    description: "A Windows tool that turns a short script into a project’s files and folders.",
    stack: ["C#", ".NET 8", "WinUI 3"],
    url: profile.github + "/File-Hierarchy-Generator-tool",
    detail: "Start with a template or write a structure from scratch. Preview the tree as you type, create it on disk or export a README.",
  },
] as const;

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
