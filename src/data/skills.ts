interface SkillCategory {
  title: string;
  technologies: string[];
}

// Main stacks reviewed and approved by the owner.
export const skills: SkillCategory[] = [
  {
    title: "Backend",
    technologies: [
      "Go",
      "C# / .NET",
      "Node.js",
      "REST / gRPC",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Kubernetes",
      "Docker",
      "CI/CD",
      "AWS",
    ],
  },
  {
    title: "Frontend",
    technologies: ["React", "JavaScript", "TypeScript"],
  },
  {
    title: "Blockchain",
    technologies: [
      "Solidity",
      "Ethereum / EVM",
      "OpenZeppelin",
      "Foundry",
      "Hardhat",
      "ethers.js",
      "Gas Optimization",
      "Blockchain Security",
    ],
  },
  {
    title: "System Analysis",
    technologies: [
      "Requirements Analysis",
      "BRD / SRS",
      "UML",
      "BPMN",
      "User Stories",
      "UAT",
      "Agile / Scrum",
    ],
  },
];
