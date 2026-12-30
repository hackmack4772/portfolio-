import { Terminal as TerminalIcon } from "lucide-react";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { useExperience } from "./usePortfolioDate";
import { text } from "./utils";

export function HeroTerminal() {
  const { about, contact } = usePortfolio();
  const years = useExperience();
  return (
    <div className="p-hero-code">
      <div className="p-terminal-bar">
        <span className="p-terminal-lights" aria-hidden="true"><i/><i/><i/></span>
        <span>engineer.ts</span>
        <TerminalIcon size={15} aria-hidden="true"/>
      </div>
      <pre aria-label="Engineer profile displayed as code"><code>
        <span className="p-code-key">const</span>{" engineer = {\n"}
        {"  name: "}<span className="p-code-string">{JSON.stringify(text(about.name, "Aamir Saleem Lone"))}</span>{",\n"}
        {"  role: "}<span className="p-code-string">{"\"Full-Stack Engineer\""}</span>{",\n"}
        {"  experience: "}<span className="p-code-number">{JSON.stringify(years + " years")}</span>{",\n"}
        {"  location: "}<span className="p-code-string">{JSON.stringify(text(contact.address, "Bengaluru, India"))}</span>{",\n"}
        {"  stack: ["}<span className="p-code-string">{"\"React\", \"Node\", \"TS\""}</span>{"]\n};"}
      </code></pre>
    </div>
  );
}

