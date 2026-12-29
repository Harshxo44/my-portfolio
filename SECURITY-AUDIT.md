# Portfolio security review

Local defensive source, configuration and build review. Scope excludes live traffic, remote repository settings, third-party projects, document contents and provider logs. Findings describe this static portfolio only.

## Release priorities

1. Confirm all eight public/resume files and public certificates are intended for distribution. Even unlinked files are copied. Review metadata and personal details. No files were withdrawn.
2. Deploy the lockfile and hosting changes. Verify actual HTTPS headers. Pages receives the HTML CSP and referrer fallback. HSTS and frame protection depend on the serving host. [MDN explains the frame-ancestors header requirement](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).
3. Smoke-test the intro, theme, lazy sections, audio, terminal and downloads in a production browser. Check CSP reports and network traffic. Review branch protections and deployment approvals. Workflow actions still use major tags and could be pinned to verified commits.

## Checks

| # | Area | Result |
|---|---|---|
|1|XSS|React renders chat and terminal text. Hash navigation uses getElementById. No reflected or stored feed found. Removed raw HTML from chart styles. Keep chart configuration trusted.|
|2|IDOR|No user records. Static documents are public.|
|3|Admin|No admin routes or privileged API found.|
|4|API keys|No common key signatures found in checked text history or generated JS and HTML. No production maps. Live requests and remote refs unverified.|
|5|Prompt injection|Local replies only. See AI section.|
|6|Privilege escalation|No roles, signup or token handling.|
|7|Price manipulation|No checkout.|
|8|Fake payments|No payment confirmation or webhook.|
|9|Coupons|No redemption state.|
|10|Quantities|No orders. Audio volume now rejects nonfinite stored values and clamps to 0–1.|
|11|OTP|No OTP issuance or verification.|
|12|SQL injection|No database queries.|
|13|Environment files|No .env filenames found in available Git history. Expanded ignore rules for variants and key files. Pattern checks cannot exclude every secret.|
|14|Uploads|No file ingestion. PDF and DOCX downloads are static.|
|15|Sessions|No login. Storage holds preferences and intro state.|
|16|CSRF|No authenticated mutations. CSP blocks native form submissions.|
|17|CORS|Disabled Vite dev CORS. Live headers unverified.|
|18|Rate limits|No application API. Hosting limits unverified.|
|19|Dependencies|npm audit flagged Vite, lodash, nanoid, picomatch, postcss, rollup and source-map-js. Updated Vite to 6.4.6 and refreshed lockfile. Zero reported advisories afterward. Reachability and latest-version status were not established.|
|20|Headers|Externalized scripts and added production CSP. Inline styles remain allowed for UI styling. Configured CSP, HSTS, frame denial, nosniff, referrer and permissions headers for Netlify and Vercel.|
|21|SSRF|No server fetch or proxy.|
|22|Traversal|No application filesystem handler. Publish only build/.|
|23|Logs|No console logging found in src. Host errors unverified.|
|24|Credentials|No service credentials identified in checked text. Keep secrets out of client code and VITE-prefixed variables.|
|25|Integrations|External profile and project links lead to independently managed services.|
|26|Spam|Public email can be harvested. No submission backend. Consider a public alias.|
|27|Development|Restricted three network-wide launchers and Vite defaults to loopback.|
|28|Redirects|No input-driven redirect found. Reviewed configured links and blank-target attributes.|
|29|Resource use|Terminal input capped at 256 characters. Assistant capped at 1,000 characters and 50 messages with pending reply guard. Media bandwidth depends on host controls.|
|30|Deployment|Separated Pages write and OIDC permissions from build. Disabled checkout credential persistence. Selected Node 22 for CI.|

## AI scope

AIAssistant.tsx uses preset replies and appears unused. The terminal matches predefined commands via own-property checks and triggers fixed UI actions. No model, confidential prompt, document parser, private retrieval, shared conversations, generated Markdown/HTML rendering, agent tools or shell execution was identified. Direct and indirect prompt injection, document leakage, agent permissions, model billing, quotas, inference timeouts and concurrency have no identified execution path here. Linked demos require separate review.

## Verification

Local build and separate clean npm ci --ignore-scripts plus npm run build passed. Inspected generated CSP and checked for maps. No browser or deployment tests. History checks used selected credential patterns and filenames, excluding full binary document inspection.
