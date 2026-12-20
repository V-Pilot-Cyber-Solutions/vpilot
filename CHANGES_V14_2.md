# V14.2 changes (from V14.1)
Positioning: PUDICA Autonomy is built around one core service, Integrated Vulnerability Remediation (formerly "Automated Remediations"), combining
(1) compliance-state configuration impact, (2) infrastructure configuration remediation across L1-L6 and the perimeter, and (3) application-layer remediation
(ProdSecApps coordinates, developers fix code, release owner decides). Compliance Management, Integrated SIEM Monitoring, Autonomous Incident Response and
NextGen Resilience Management are presented as services that feed, protect or prove the core.

- New RemediationCore component (src/components/Blueprints.jsx + styles/blueprints.css): three domains converge on the core, four services extend it; animated
  flowing connectors and breathing core rings; hover/focus/click detail with aria-live; static on reduced motion; stacked layout under 900px.
- /pudica-autonomy: new hero headline and lead; Remediation core and the 7-stage flow now open the page; services section rewritten; on-page nav adds "Remediation core".
- /architecture/pudica: Remediation core above the flow.
- Services catalogue: remediation service listed first, with a new "Three remediation domains, one workflow" table; workstream explorer, lifecycle,
  ticket ownership, menus, home, portfolio, FAQ, managed-services and meta copy updated. "PUDICA <service>" prefixes removed from explorer labels.
Verified: npm run build OK; Chromium at 1440px/390px on /pudica-autonomy and /services/pudica-remediate: no overflow, no runtime errors.
