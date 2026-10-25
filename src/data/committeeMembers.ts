// ─────────────────────────────────────────────────────────────
// Committee Members, Academic Year 2026/27
// Update each academic year with new committee details.
//
// Photos live in public/images/committee/{slug}.jpg
// ─────────────────────────────────────────────────────────────

export interface CommitteeMember {
  id: number;
  name: string;
  position: string;
  committee?: "executive" | "intermediary";
  year: string;
  bio: string;
  email?: string;
  linkedin?: string;
  photo?: string;
  slug: string;
}

export const committeeMembers: CommitteeMember[] = [
  {
    id: 1,
    name: "Armaanpreet Singh",
    position: "President",
    year: "Third Year LLB Law with Business Law",
    bio: "Armaanpreet Singh is a third year LLB Law with Business Law student and the President of the Birmingham City University Law Society. A passionate advocate and competitive mooting champion, he is dedicated to driving the strategic growth of the society, enhancing member engagement, and fostering corporate connections to prepare students for successful legal careers.",
    email: "armaanpreet.singh@mail.bcu.ac.uk",
    linkedin: "https://www.linkedin.com/in/armaanpreet-singh-a42789244/",
    photo: "/images/committee/armaanpreet-singh.jpg",
    slug: "armaanpreet-singh",
  },
  {
    id: 2,
    name: "Mursal Hottak",
    position: "Secretary",
    year: "Second Year LLB Law",
    bio: "Mursal Hottak is a second-year Law student at Birmingham City University and serves as Secretary of the BCU Law Society. An accomplished public speaker, she was crowned Mooting Champion in both semesters of her first year and won the Semester One Debating Competition, demonstrating her advocacy, communication, and legal reasoning skills. As Secretary, Mursal supports the day-to-day operations of the society while helping to create opportunities for students to develop their confidence, commercial awareness, and professional skills. She is passionate about encouraging fellow law students to engage in competitions, networking opportunities, and practical experiences that prepare them for successful careers in the legal profession.",
    email: "mursal.hottak@mail.bcu.ac.uk",
    linkedin: "https://www.linkedin.com/in/mursal-hottak-7b8b672a1/",
    photo: "/images/committee/mursal-hottak.jpg",
    slug: "mursal-hottak",
  },
  {
    id: 3,
    name: "Gia Dhami",
    position: "Treasurer",
    year: "LLB Law, Birmingham City University",
    bio: "Gia Dhami is a Law student at Birmingham City University and currently serves as Treasurer of the BCU Law Society. Previously, she was President of the League of Justice Pro Bono Team during the 2025/26 academic year, where she led the growth of the organisation from 12 to over 80 active members and helped raise more than £2,600 for charity through the Law School Challenge. Passionate about access to justice, leadership, and student development, Gia has contributed extensive volunteering hours across a range of legal and pro bono initiatives. Her dedication was recognised nationally when she was shortlisted for Best Contribution by an Individual at the 2026 LawWorks and Attorney General's Student Pro Bono Awards. As Treasurer, she is committed to supporting opportunities that help students develop practical legal skills, expand their professional networks, and enhance their employability throughout their legal careers.",
    email: "lawsociety@bcusu.com",
    linkedin: "https://www.linkedin.com/in/gia-dhami/",
    photo: "/images/committee/gia-dhami.jpg",
    slug: "gia-dhami",
  },
  {
    id: 4,
    name: "Salwa Ahmed",
    position: "Participation & Inclusion Executive",
    year: "",
    bio: "Salwa Ahmed serves as Participation & Inclusion Executive for BCU Law & Debating Society.",
    linkedin: "https://www.linkedin.com/in/salwa-a-9066582b3/",
    photo: "/images/committee/salwa-ahmed.png",
    slug: "salwa-ahmed",
  },
  {
    id: 5,
    name: "Maryam Ahmad",
    position: "Head of Development",
    committee: "intermediary",
    year: "Law Graduate, Birmingham City University",
    bio: "Maryam is a Law graduate from Birmingham City University. She serves as the Head of Development of the BCU Law and Debating Society. During her time at university, she won the Debate competition in her first year, and later served as both Secretary and President of the society. Under her leadership, she helped grow the society into one of BCU's largest student communities.\n\nAs Head of Development, Maryam is passionate about developing and creating workshops for students to strengthen their legal knowledge, advocacy, and professional confidence. She is committed to supporting members through mooting, debating, public speaking, and other skills-based activities that bridge the gap between academic study and legal practice. She also runs the society's book club, creating opportunities for members to explore their love of reading and connect with one another beyond their legal studies. She hopes to empower students to challenge themselves, develop their potential, and prepare for successful careers in the legal profession.",
    linkedin: "https://www.linkedin.com/in/maryam-a-259297235/",
    photo: "/images/committee/maryam-ahmad.png",
    slug: "maryam-ahmad",
  },
  {
    id: 6,
    name: "Tayyeb Nadeem Somro",
    position: "Head of Engagement",
    committee: "intermediary",
    year: "Final Year Cyber Security",
    bio: "Tayyeb Nadeem Somro is a final-year Cyber Security student at Birmingham City University and serves on the committee of the BCU Law and Debating Society. Currently an Operations Associate at Techstars, he brings experience spanning technology, entrepreneurship, and leadership. A published researcher and former Cyber Security Intern at National Gas, he is also the founder of Unihack, BCU Innovation Labs, Zentic Health and President of the BCU Computing Society, where he has led initiatives connecting students with industry opportunities and professional development.",
    photo: "/images/committee/tayyeb-nadeem-somro.png",
    slug: "tayyeb-nadeem-somro",
  },
];
