interface Profile {
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  heroTitles: [string, string, string, string];
  description: string;
  about: string;
  photo: string;
  resume: string;
}

export const profile: Profile = {
  firstName: "Amr",
  lastName: "Ahmed",
  initials: "AA",
  title: "Full Stack Software Engineer & Business/System Analyst",
  heroTitles: [
    "Golang Backend Engineer",
    "Full Stack Software Engineer",
    "Blockchain & Smart Contract Engineer",
    "Business/System Analyst",
  ],
  description:
    "Bridging the gap between business requirements and technical solutions. " +
    "Designing scalable systems and building modern web applications" +
    ", with additional expertise in blockchain technologies.",
  about:
    "I'm a software engineer and business/system analyst with over 20 years of professional experience, combining business understanding with technical expertise. " +
    "I specialize in Go backend development, scalable architectures, and full-stack web applications. " +
    "My technical expertise also extends to blockchain technologies and smart contract development. " +
    "I'm passionate about transforming complex business requirements into efficient, reliable, and maintainable software solutions. " +
    "I continuously explore emerging technologies and modern engineering practices to expand my capabilities.",
  // Photo path is relative to public/; the résumé is hosted externally.
  photo: "images/amr-ahmed.jpeg",
  resume: "https://drive.google.com/file/d/1JzWWpmFbQYzICKvn3mDshLTRy_DCNpP5/view?usp=sharing",
};
