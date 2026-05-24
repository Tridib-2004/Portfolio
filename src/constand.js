//import all the image present in assets -tech_logos folder
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';

import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';



import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';

import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';

import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png'

import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';

import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';


import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';

import iitiLogo from './assets/iiti.png';
import collegeLogo from './assets/college.png';
import hsLogo from './assets/hs.png';
import tradingLogo from './assets/trading.png';
import foodwasteLogo from './assets/foodwaste.png';
import videoLogo from './assets/video.png';
import weatherLogo from './assets/weather.png';
import easyjobLogo from './assets/easyjob.png';
import hotelLogo from './assets/hotel.png';
import linkedinLogo from './assets/lindin.png'


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      
      { name: 'JavaScript', logo: javascriptLogo },
      
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'MongoDB Compass', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      
    ],
  },
];


 export const experiences = [
    {
  id: 0,
  img: iitiLogo, // replace with your institute/company logo variable
  role: "Business Analytics Intern",
  company: "Indian Institute of Internship",
  date: "July 2025 - Complete",
  desc: "Worked as a Business Analytics Intern, focusing on analyzing datasets to extract meaningful insights and support data-driven decision-making. Gained hands-on experience in data cleaning, visualization, and reporting using analytical tools and techniques. Collaborated on real-world business problems to improve operational efficiency and performance tracking.",
  skills: [
    "Excel",
    "Data Analysis",
    "SQL",
    "Power BI",
    "Data Visualization",
    "Business Intelligence",
    "Problem Solving"
  ],
}
 ];


 export const education = [
  {
    id: 0,
    img: collegeLogo,
    school: "Meghnad Saha Institute of Technology (MAKAUT)",
    date: "2022 - Present",
    grade: "7.67 GPA",
    desc: "I am currently pursuing my B.Tech in Computer Science and Engineering (IoT) from Meghnad Saha Institute of Technology under MAKAUT. During my studies, I have gained knowledge in programming, web development, database management systems, computer networks, and IoT technologies. I have also worked on different academic and personal projects to improve my practical and problem-solving skills.",
    degree: "Bachelor of Technology - Computer Science and Engineering (IoT)",
  },
  {
    id: 1,
    img: hsLogo,
    school: "Arjuni Sri Sri Ramkrishna Adarsha Vidyamandir",
    date: "2020 - 2022",
    grade: "94.8%",
    desc: "I completed my Higher Secondary education under the West Bengal Council of Higher Secondary Education. I studied Science stream subjects and developed a strong academic foundation in Mathematics, Physics, and Computer-related subjects.",
    degree: "Higher Secondary (WBCHSE)",
  },
  {
    id: 2,
    img: hsLogo,
    school: "Arjuni Sri Sri Ramkrishna Adarsha Vidyamandir",
    date: "2019 - 2020",
    grade: "90.8%",
    desc: "I completed my Secondary education under the West Bengal Board of Secondary Education. During my school years, I built a strong foundation in science, mathematics, and analytical thinking.",
    degree: "Secondary (WBBSE)",
  },
];



export const projects = [
  {
    id: 0,
    title: "Online Trading Platform",
    description:
      "Developed a full-stack online trading platform with real-time stock data, secure user authentication, and portfolio tracking features. Built the frontend using React.js, Bootstrap, and Material UI, while the backend was developed with Node.js and Express.js. Integrated Chart.js for interactive vertical and doughnut charts to visualize stock performance, investment trends, and user analytics.",
    image: tradingLogo,
    tags: [
      "React JS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Bootstrap",
      "Material UI",
      "Chart.js",
      "JavaScript",
    ],
    github: "https://github.com/Tridib-2004/Zerodha",
    webapp: "YOUR_WEBAPP_LINK",
  },

  {
    id: 1,
    title: "Smart Food Waste Management App",
    description:
      "Built a Smart Food Waste Management system that connects restaurants, grocery stores, and charities to reduce food wastage. Developed features for listing surplus food, handling real-time food requests, and admin monitoring. The platform was built using Node.js, Express.js, MongoDB, and JavaScript for efficient food distribution and management.",
    image: foodwasteLogo,
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST API",
      "HTML",
      "CSS",
    ],
    github: "https://github.com/Tridib-2004/Food-donation",
    webapp: "https://food-donation-owin.onrender.com",
  },

  {
    id: 2,
    title: "Realtime Video Conferencing App",
    description:
      "Developed a full-stack real-time video conferencing application with a responsive React.js frontend and Node.js/Express backend. Implemented peer-to-peer audio and video communication using WebRTC and real-time signaling with Socket.IO. Features include video calling, screen sharing, live group chat, and multi-user meeting support.",
    image: videoLogo,
    tags: [
      "React JS",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "WebRTC",
      "JavaScript",
      "CSS",
    ],
    github: "https://github.com/Tridib-2004/video_conference_app_FRONTED-",
    webapp: "YOUR_WEBAPP_LINK",
  },

  {
    id: 3,
    title: "IoT Weather Station App",
    description:
      "Designed and developed an IoT-based Weather Station system for real-time environmental data collection and visualization. Built hardware modules using IoT sensors for collecting temperature, humidity, and weather data. Developed a MERN stack dashboard for data visualization and integrated Machine Learning models for weather prediction, forecasting, and data validation.",
    image: weatherLogo,
    tags: [
      "IoT",
      "React JS",
      "Node.js",
      "MongoDB",
      "Express.js",
      "Machine Learning",
      "Data Visualization",
      "Chart.js",
    ],
    github: "https://github.com/Tridib-2004/weather_frontend",
    webapp: "https://rain-pred-d640.onrender.com",
  },

  {
    id: 4,
    title: "EasyJob - Job Portal",
    description:
      "Created a MERN stack job portal platform where job seekers can register, search, and apply for jobs, while employers can post job openings and manage applications. Implemented Redux for state management and integrated automated email notifications for new job postings and application updates.",
    image: easyjobLogo,
    tags: [
      "React JS",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Email Automation",
      "JavaScript",
    ],
    github: "https://github.com/Tridib-2004/EasyJob",
    webapp: "https://easyjob-1-e2l1.onrender.com/",
  },

  {
    id: 5,
    title: "Hotel Booking Website",
    description:
      "Developed a hotel booking web application with room listings, booking management, and responsive UI design. Built the frontend using EJS, Bootstrap, HTML, CSS, and JavaScript, while the backend was developed using Node.js and Express.js for handling bookings and user management.",
    image: hotelLogo,
    tags: [
      "Node.js",
      "Express.js",
      "EJS",
      "Bootstrap",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    github: "https://github.com/Tridib-2004/majorProject",
    webapp: "https://majorproject-ohuy.onrender.com",
  },

  {
    id: 6,
    title: "LinkedIn Clone",
    description:
      "Currently developing a LinkedIn-inspired professional networking platform with features such as user authentication, profile management, post creation, connections, and real-time interactions. The project focuses on building a scalable and responsive social networking experience using the MERN stack.",
    image: linkedinLogo,
    tags: [
      "React JS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "Authentication",
      "JavaScript",
    ],
    github: "YOUR_GITHUB_LINK",
    webapp: "YOUR_WEBAPP_LINK",
  },
];
