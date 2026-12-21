import Image from "next/image";
import { TOOL_LOGOS } from "@/components/course-page/parts/toolLogos";

const L = "/techstack_logos/";

const LOGOS: Record<string, string> = {
  ...TOOL_LOGOS,
  selenium: `${L}selenium-logo.svg`,
  java: `${L}java-logo.svg`,
  git: `${L}git-logo.svg`,
  jenkins: `${L}jenkins-logo.svg`,
  appium: `${L}appium-logo.svg`,
  tensorflow: `${L}tensorflow-logo.svg`,
  r: `${L}r-logo.svg`,
  rstudio: `${L}rstudio-logo.svg`,
  ggplot2: `${L}ggplot2-logo.svg`,
  "jupyter notebook": `${L}jupyter-logo.svg`,
  hadoop: `${L}hadoop-logo.svg`,
  databricks: `${L}databricks-logo.svg`,
  chatgpt: `${L}OpenAI-logo.png`,
  claude: `${L}anthropic-logo.svg`,
  gemini: `${L}gemini-logo.svg`,
  "stable diffusion": `${L}stable-diffusion-logo.webp`,
  deepseek: `${L}deepseek-logo.svg`,
  "google ads": `${L}google-ads-logo.svg`,
  ga4: `${L}google-analytics-logo.svg`,
  "google search console": `${L}google-search-console-logo.svg`,
  "looker studio": `${L}Google-Looker-Studio-logo.svg`,
  "meta ads": `${L}Meta-Ads-Manager-logo.png`,
  zapier: `${L}zapier-logo.svg`,
  canva: `${L}canva-logo.svg`,
  linkedin: `${L}linkedin-logo.svg`,
  nmap: `${L}nmap-logo.png`,
  wireshark: `${L}wireshark-logo.svg`,
  linux: `${L}linux-logo.svg`,
  "ubuntu linux": `${L}ubuntu-logo.svg`,
  windows: `${L}windows-logo.svg`,
  powershell: `${L}powershell-logo.svg`,
  virtualbox: `${L}virtualbox-logo.svg`,
  snort: `${L}snort-logo.svg`,
  nessus: `${L}tenable-logo.svg`,
  "burp suite": `${L}burp-suite-logo.svg`,
  aws: `${L}aws-logo.png`,
  azure: `${L}azure-logo.svg`,
};

/** Tool names as white chips, with a logo where we have one. */
export default function ToolChips({ tools }: { tools: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tools you use">
      {tools.map((t) => {
        const logo = LOGOS[t.toLowerCase()];
        return (
          <li
            key={t}
            className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
          >
            {logo && <Image src={logo} alt="" width={16} height={16} className="h-4 w-4 object-contain" />}
            {t}
          </li>
        );
      })}
    </ul>
  );
}
