// Google reviews of CDPL, copied as posted (names included). A review that
// Google shows shortened ends with "…".

export type CourseReviewGroup = "testing" | "data" | "ai" | "general";

export type CourseReview = {
  name: string;
  course: string;
  group: CourseReviewGroup;
  quote: string;
};

export const COURSE_REVIEWS: CourseReview[] = [
  {
    name: "abhishek mistry",
    course: "Software Testing",
    group: "testing",
    quote:
      "I recently completed a course at Cinute Digital and passed my ISTQB certification thanks to their excellent training! The curriculum was thorough, the instructors were experts, and the hands-on projects were incredibly helpful. Highly recommend Cinute Digital for anyone looking to excel in their career!",
  },
  {
    name: "Mansi Patil",
    course: "Manual Testing",
    group: "testing",
    quote:
      "I am writing to express my heartfelt gratitude for the exceptional training and placement support provided by your esteemed institute. The manual testing training I received at CDPL was thorough and of the highest quality, equipping me with the essential skills and knowledge needed to excel in the field.",
  },
  {
    name: "772 _Sagar Gore",
    course: "Automation Testing",
    group: "testing",
    quote:
      "I recently completed the software testing class, and it was an excellent learning experience! The course was well-structured, covering everything from manual testing fundamentals to advanced automation techniques. The instructor explained…",
  },
  {
    name: "Shaikh Saad",
    course: "Automation Testing",
    group: "testing",
    quote:
      "I had an excellent learning experience with Cinute Digital. Their software testing training was thorough, practical, and industry-relevant, covering both manual and automation concepts. The instructors were supportive and ensured all…",
  },
  {
    name: "sunil kumar",
    course: "Data Analytics",
    group: "data",
    quote:
      "I find CDPL to be the best institute for learning data analytics. Trainers are friendly and polite. Cezzane sir, rehmat maam are very supportive. The course is well organised and designed.",
  },
  {
    name: "Nimisha Srivastava",
    course: "Data Analytics",
    group: "data",
    quote:
      "I did an ITR at cinute digital for 3 months. During the training, I got to learn and work on tools like Excel, SQL, Python etc. I also worked on real-time projects which helped me understand how data is cleaned, analyzed, and presented. Overall it was an knowledgeable and great experience.",
  },
  {
    name: "Divyanshu Oza",
    course: "Power BI",
    group: "data",
    quote:
      "Had a really great learning about advanced data analyst. Got to learn how to use tools like powerbi tableau in depth. Had a really good time with vaibhav sir and rehmat ma'am. Really helpful with different projects and helped me grow.…",
  },
  {
    name: "Priyanka Agre",
    course: "Data Science",
    group: "data",
    quote:
      "I recently completed the Data Science course at Cinute Digital, and it exceeded my expectations! The content was comprehensive, the instructors were knowledgeable, and the hands-on projects were invaluable. Highly recommend this course to anyone looking to dive into the world of data science!",
  },
  {
    name: "Om Harsora",
    course: "Data Science",
    group: "data",
    quote:
      "My data science internship was a valuable learning experience where I applied machine learning techniques to real world datasets. It enhanced my skills in data analysis, Python programming, and model building!",
  },
  {
    name: "Heena Pathan",
    course: "Machine Learning",
    group: "ai",
    quote:
      "Just finished the Machine Learning course at Cinute Digital, and it blew me away! The teachers explained each and every thing in detail, the lessons were easy to follow, and the projects were eye-opening. Definitely recommend it if you're looking for machine learning.",
  },
  {
    name: "Ravish Kumar",
    course: "Prompt Engineering",
    group: "ai",
    quote:
      "I'm taking the Prompt Engineering course at Cinute Digital, and it's awesome! The classrooms are comfy and bright, and the teachers are super nice. Learning here is really fun. If you want a cool place to learn, this is it!",
  },
  {
    name: "IMAAD CHONCHE",
    course: "General",
    group: "general",
    quote:
      "It was an excellent learning experience. The course content was well-structured, and the instructor's delivery was outstanding. This institute truly stands out with its small batch sizes, offering personalized attention to each learner.",
  },
];
