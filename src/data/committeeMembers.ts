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
  committee?: "executive" | "intermediary" | "subsidiary";
  year: string;
  bio: string;
  email?: string;
  linkedin?: string;
  photo?: string;
  photoPosition?: string;
  photoScale?: number;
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
    year: "Second Year LLB Law",
    bio: "Salwa Ahmed is a second‑year Law student at Birmingham City University, and is currently Participation & Inclusion Executive of the Law and Debating Society. Having actively engaged in debating and mooting throughout her first year, including structured advocacy workshops and competitive moots, she plans to continue sharpening both written and oral advocacy as she progresses through her degree.\n\nIn this role, Salwa supports the society’s goals to widen engagement, ensuring and encouraging students from all backgrounds to participate in opportunities that build their legal reasoning, commercial awareness, and professional skills. Her experiences across client‑facing roles and pro bono services allows her to bring empathy, organisation, and clarity to every responsibility she undertakes.",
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
    bio: "Tayyeb Nadeem Somro is a final-year Cyber Security student at Birmingham City University and serves on the committee of the BCU Law and Debating Society. Currently an Operations Associate at Techstars, he brings experience spanning technology, entrepreneurship, and leadership.\n\nA published researcher and former Cyber Security Intern at National Gas, he is also the founder of Unihack, BCU Innovation Labs, Zentic Health and former founding President of the BCU Computing Society, where he has led initiatives connecting students with industry opportunities and professional development.",
    linkedin: "https://www.linkedin.com/in/tayyeb-nadeem-somro/",
    photo: "/images/committee/tayyeb-nadeem-somro.png",
    slug: "tayyeb-nadeem-somro",
  },
  {
    id: 7,
    name: "Malaikah Ramzan",
    position: "Journalist",
    committee: "subsidiary",
    year: "First Year LLB Law",
    bio: "Malaikah Ramzan is a first-year LLB Law student at Birmingham City University and a journalist for the BCU Law and Debating Society. A keen writer and occasional debater with a strong interest in legal affairs, she contributes articles on case law, global affairs, and career advice, drawing on her research, communication, and advocacy skills.\n\nIn this role, Malaikah helps produce the society's newsletter, keeping fellow students informed on developments in the law while highlighting opportunities to build their confidence and professional skills. She is also co-founder of the society's newsletter and journal, The Law Society Chronicles and Vibes and Statutes. She is passionate about encouraging law students to engage with competitions, networking opportunities, and practical experiences that prepare them for successful careers in the legal profession.",
    slug: "malaikah-ramzan",
  },
  {
    id: 8,
    name: "Maryam Hussain",
    position: "Journalist",
    committee: "subsidiary",
    year: "Second Year LLB Law",
    bio: "Maryam Hussain is a second-year LLB Law student at Birmingham City University, who currently serves as the elected Journalist of the BCU Law Society.\n\nIn her editorial role, Maryam operates and establishes high-quality newsletters and articles outlining: society events, debates, moots and external academic opportunities.\n\nAs a result, Maryam is the co-founder of the BCU Law Society Newsletter and Journal: ‘The Law Society Chronicles’ and ‘Vibes and Statutes’.\n\nMaryam’s publications continously insinuate her strong work-ethic, analytical thinking and writing proficiency as she strives to conform to the highest of calibres.",
    photo: "/images/committee/maryam-hussain.jpg",
    photoPosition: "center top",
    slug: "maryam-hussain",
  },
  {
    id: 9,
    name: "Kaya Kaur",
    position: "Debating Officer",
    committee: "subsidiary",
    year: "First Year Law",
    bio: "Kaya Kaur is a first-year Law student and serves as Debating Officer of the BCU Law Society. An accomplished debater with a passion for advocacy and public speaking, she aims to make debating accessible to all students, regardless of experience. She is committed to fostering an inclusive environment where students can challenge perspectives, strengthen their arguments and build confidence in public speaking. Through engaging discussions and debates, she hopes to equip students with transferable skills that support their academic and professional growth.",
    photo: "/images/committee/kaya-kaur.jpeg",
    photoPosition: "center 35%",
    photoScale: 1.04,
    slug: "kaya-kaur",
  },
  {
    id: 10,
    name: "Rafay Sharif",
    position: "Social Media Officer",
    committee: "subsidiary",
    year: "Second Year LLB Law",
    bio: "Rafay Sharif is a second-year LLB Law student and the Social Media Officer for the Birmingham City University Law Society. Carrying a track record of First-Class (1:1) grades across his first year, he combines sharp academic rigor with a creative, easy-going approach to student leadership.\n\nBringing his background in digital media and design to the society, Rafay runs our social media channels on the principle of fun, transforming legal education and community events into engaging, vibrant stories. Whether he is producing creative content or connecting with peers, he is passionate about building a welcoming, dynamic community where aspiring lawyers can thrive, connect, and enjoy their university journey.",
    photo: "/images/committee/rafay-sharif.jpg",
    slug: "rafay-sharif",
  },
  {
    id: 11,
    name: "Mirah Kauser",
    position: "Events Manager",
    committee: "subsidiary",
    year: "Third Year Law with Business",
    bio: "Mirah Kauser is a third-year Law with Business student at Birmingham City University and currently serves as Events Manager of the BCU Law Society. Alongside her studies, she is actively involved in student leadership, pro bono work and initiatives that promote legal education, professional development and student engagement.\n\nPreviously, Mirah served as Vice President of the BCU League of Justice Pro Bono Team, where she helped organise charity fundraising initiatives, collaborative events and networking opportunities in support of access to justice. Through weekly bake sales, charity events and partnerships with other university societies and external organisations, she contributed to raising £4,197 for LawWorks and Advocate, surpassing the team’s original fundraising target of £2,098.\n\nAs Events Manager, Mirah is committed to delivering engaging, inclusive and professionally valuable experiences for BCU Law students. From interactive workshops and mooting opportunities to networking events and social activities, she aims to create opportunities that help students build confidence, develop practical legal skills, connect with legal professionals and make the most of their university experience.",
    photo: "/images/committee/mirah-kauser.jpg",
    slug: "mirah-kauser",
  },
  {
    id: 12,
    name: "Luyando Chonya",
    position: "Debating Officer",
    committee: "subsidiary",
    year: "Second Year Law",
    bio: "Luyando Chonya is a second-year Law student at Birmingham City University and serves as the Debating Officer of the BCU Law Society. As a passionate public speaker and advocate, he is committed to fostering a culture of constructive debate, helping members develop their advocacy, public speaking and communication skills, and creating an inclusive space where everyone feels empowered to express, challenge and defend their opinions with confidence.",
    photo: "/images/committee/luyando-chonya.jpg",
    slug: "luyando-chonya",
  },
  {
    id: 13,
    name: "Ayaan Ahmed",
    position: "Outreach Officer",
    committee: "subsidiary",
    year: "",
    bio: "Ayaan Ahmed serves as Outreach Officer for BCU Law & Debating Society.",
    slug: "ayaan-ahmed",
  },
  {
    id: 14,
    name: "Danyal",
    position: "Mooting Officer",
    committee: "subsidiary",
    year: "",
    bio: "Danyal serves as Mooting Officer for BCU Law & Debating Society.",
    slug: "danyal",
  },
  {
    id: 15,
    name: "Mariam",
    position: "Mooting Officer",
    committee: "subsidiary",
    year: "",
    bio: "Mariam serves as Mooting Officer for BCU Law & Debating Society.",
    slug: "mariam",
  },
  {
    id: 16,
    name: "Nabila",
    position: "Careers Officer",
    committee: "subsidiary",
    year: "",
    bio: "Nabila serves as Careers Officer for BCU Law & Debating Society.",
    slug: "nabila",
  },
  {
    id: 17,
    name: "Yesmeen Singh",
    position: "Social Media Officer",
    committee: "subsidiary",
    year: "",
    bio: "Yesmeen Singh serves as Social Media Officer for BCU Law & Debating Society.",
    photo: "/images/committee/yesmeen-singh.png",
    photoPosition: "27% center",
    slug: "yesmeen-singh",
  },
];
