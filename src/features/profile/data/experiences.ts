import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "coderarena",
    companyName: "CoderArena",
    companyWebsite: "https://coderarena.tech",
    location: "Digha, West Bengal, India",
    isCurrentEmployer: true,
    positions: [
      {
        id: "coderarena-creator",
        title: "Full-Stack Engineer & Creator",
        employmentPeriod: { start: "2026" },
        description: "Built and launched a coding practice platform with interview prep, editorial solutions, and progress analytics. Developed its code execution and web infrastructure.",
        icon: "code",
        isExpanded: true,
      },
    ],
  },
  {
    id: "srabu-consultancy-services",
    companyName: "Srabu Consultancy Services",
    location: "Kolkata, West Bengal, India",
    locationType: "Hybrid",
    positions: [
      {
        id: "srabu-intern",
        title: "Associate Software Engineer Intern",
        employmentType: "Internship",
        employmentPeriod: { start: "10.2025", end: "12.2025" },
        description: "Worked on IT consulting and digital marketing software as part of the Software Development & Engineering Team. [View confirmation letter](https://drive.google.com/file/d/13xNcTGZ1cUgJK-XcH_DYiojGuXETK-EL/view?usp=sharing).",
        icon: "code",
      },
    ],
  },
];

export const EDUCATION: Experience[] = [
  {
    id: "college",
    companyName: "Ramkrishna Mahato Government Engineering College",
    positions: [
      {
        id: "btech",
        title: "B.Tech in Computer Science & Engineering",
        employmentPeriod: { start: "2023", end: "2027" },
        description: "Currently pursuing a B.Tech, with coursework in data structures, algorithms, database management, and software engineering. Current CGPA is 7.85.",
        icon: "education",
        skills: ["Data Structures", "Algorithms", "Web Development", "Java"],
      },
    ],
  },
  {
    id: "bodhra",
    companyName: "Bodhra Pantheswari High School",
    positions: [
      {
        id: "higher-secondary",
        title: "Higher Secondary (Class XII)",
        employmentPeriod: { start: "04.2021", end: "06.2023" },
        icon: "education",
      },
      {
        id: "secondary",
        title: "Secondary Education (Class X)",
        employmentPeriod: { start: "01.2019", end: "03.2021" },
        icon: "education",
      },
    ],
  },
];
