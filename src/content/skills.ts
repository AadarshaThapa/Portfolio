import { demoMode } from "./profile";

type SkillGroup = { id: string; title: string; items: string[] };

// Each subject appears once on the About page and is searchable from the orb.
const published: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "R", "C/C++", "MATLAB"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    items: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Cloud",
      "Spring Data JPA",
      "Spring Batch",
      "Spring WebFlux",
      "Hibernate",
      "Node.js",
      "REST APIs",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: ["React", "Angular", "D3.js"],
  },
  {
    id: "cloud",
    title: "Cloud",
    items: [
      "AWS",
      "Microsoft Azure",
      "Amazon EC2",
      "AWS Lambda",
      "Amazon S3",
      "Amazon RDS",
      "Amazon EKS",
      "AWS IAM",
      "Amazon CloudWatch",
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure & delivery",
    items: ["Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins", "Linux"],
  },
  {
    id: "messaging",
    title: "Messaging & streaming",
    items: ["Apache Kafka", "Kafka Streams", "RabbitMQ", "ActiveMQ", "Amazon SQS", "Amazon SNS"],
  },
  {
    id: "databases",
    title: "Databases & caching",
    items: ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "DynamoDB", "Redis", "Elasticsearch"],
  },
  {
    id: "testing",
    title: "Testing",
    items: ["JUnit", "Mockito", "Testcontainers", "Playwright"],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    items: [
      "OpenAI APIs",
      "LangChain",
      "LangGraph",
      "RAG",
      "Amazon Bedrock",
      "Vector databases",
      "Prompt engineering",
    ],
  },
  {
    id: "machine-learning",
    title: "Machine learning",
    items: ["TensorFlow", "PyTorch", "Scikit-learn"],
  },
  {
    id: "data",
    title: "Data & research",
    items: ["Data visualization", "Tableau", "Matplotlib", "Biopython", "Usability research"],
  },
];

// Short homepage selection, in display order. Use names from the groups above.
const featured = [
  "Java",
  "Spring Boot",
  "React",
  "AWS",
  "TypeScript",
  "PostgreSQL",
  "Docker",
  "Python",
  "D3.js",
];

const examples: SkillGroup[] = [
  { id: "web", title: "Web development", items: ["TypeScript", "React", "Next.js", "Node.js", "SQL"] },
  {
    id: "design",
    title: "Interaction design",
    items: ["Interface Design", "WebGL", "Accessibility", "Creative Coding"],
  },
];

export const skillGroups = (demoMode ? examples : published).filter((group) => group.items.length);
export const skills = skillGroups.flatMap((group) => group.items);
export const marqueeSkills = demoMode ? skills : featured.filter((name) => skills.includes(name));
