interface Expertise {
  title: string;
  description: string;
  icon: "backend" | "frontend" | "blockchain" | "analysis";
}

// Draft descriptions for the four areas agreed in the project brief.
export const expertise: Expertise[] = [
  {
    title: "Backend Engineering",
    description:
      "Designing and building microservices, robust APIs, with a focus on scalability, reliability, and performance.",
    icon: "backend",
  },
  {
    title: "Frontend Engineering",
    description:
      "Building modern, responsive, and intuitive interfaces that translate business requirements into seamless user experiences.",
    icon: "frontend",
  },
  {
    title: "Blockchain Engineering",
    description:
      "Designing and building decentralized applications, smart contracts, and blockchain integrations.",
    icon: "blockchain",
  },
  {
    title: "System Analysis",
    description:
      "Connecting business needs with technical solutions through requirements, processes and system design.",
    icon: "analysis",
  },
];
