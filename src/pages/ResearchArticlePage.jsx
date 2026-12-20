import {RESEARCH_LIBRARY,resourceBySlug} from "../data/researchLibrary";
import {ARCHITECTURES} from "../data/architecture";
import {ArchitectureExplorer} from "../components/ArchitectureExplorer";
import {Link} from "../lib/router";
import "../styles/research.css";
const official=[
 ["NIST Cybersecurity Framework 2.0","https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20"],
 ["ISO/IEC 27001 overview","https://www.iso.org/standard/27001"],
 ["CISA Known Exploited Vulnerabilities","https://www.cisa.gov/known-exploited-vulnerabilities-catalog"],
 ["Microsoft Intune and Conditional Access","https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/overview"],
 ["Microsoft Azure Virtual Desktop","https://learn.microsoft.com/en-us/azure/virtual-desktop/overview"],
 ["OWASP SAMM","https://owasp.org/projects/samm"],
 ["OWASP ASVS","https://owasp.org/www-project-application-security-verification-standard/"]
];
export function ResearchArticlePage({slug}){const item=resourceBySlug(slug);if(!item)return <div className="rh-page wrap rh-section"><h1>Resource not found</h1><Link to="/resources">Browse resources</Link></div>;
return <article className="rh-page"><header className="rh-hero wrap"><nav className="rh-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/resources">Resources</Link> / {item.category}</nav><p className="rh-kicker">V PILOT ORIGINAL · {item.category.toUpperCase()}</p><h1>{item.title}</h1><p className="rh-lede">{item.summary}</p><p className="rh-note">Editorial draft · Audience: {item.product} stakeholders · Describes operating principles and proposed capabilities, not independently validated performance.</p></header><div className="rh-article wrap">{item.sections.map(([head,body],i)=><section key={head} className="rh-article-section"><h2>{head}</h2><p>{body}</p>{i===1&&item.architecture&&ARCHITECTURES[item.architecture]&&<ArchitectureExplorer architecture={item.architecture} compact/>}</section>)}<aside className="rh-article-aside"><h2>Research foundations and scope</h2><p>{item.ref}. Source framing refers to primary standards, vendor documentation, and V Pilot's approved target portfolio. Third-party standards are not certifications of V Pilot products.</p><p>For detailed contractual deliverables, deployment availability, licensing and operating coverage, confirm the selected service scope.</p><ul>{official.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a></li>)}</ul></aside><nav className="rh-article-nav"><Link to="/resources">← Return to the research library</Link><Link to="/architecture">Explore architectures →</Link></nav></div></article>;
}
