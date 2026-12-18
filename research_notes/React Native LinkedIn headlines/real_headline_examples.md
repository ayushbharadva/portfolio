# Real LinkedIn Headlines of React Native / Mobile Engineers (2024-2026)

> **Method and caveats (read first).**
> - LinkedIn public profiles could not be fetched directly: WebFetch returned `HTTP 999` (LinkedIn's bot block) for a public profile URL, and no login was attempted. All LinkedIn examples below come from **web-search result titles and snippets** for public `linkedin.com/in/...` pages (format "Name - X"). Collected 30 Nov 2026; the search index is a snapshot, so some headlines may be months or years old.
> - **The "X" in a LinkedIn page title is not always the headline.** LinkedIn builds the title from the headline *or* from "Current title - Current company". Strings with separators (`|`, `||`, `•`, `/`, `@`, brackets) or free text are clearly self-written headlines. Strings shaped like "SDE 2 - Zepto" or "Software Development Engineer - Razorpay" may be auto-generated from the current job entry. Each one is tagged below: **[H]** = clearly a headline, **[T?]** = may be the auto "title - company" string.
> - The search tool paraphrases its own snippet summaries. I quote only strings that appear in page titles or that the tool put in quotation marks as headline text.
> - Second source: the **reactnative.dev blog author list** (fetched directly). These are blog bylines, **not LinkedIn headlines**, but they show how core RN community engineers describe themselves in public. They are kept separate and do not count toward the LinkedIn proportions.
> - The search tool would not run queries containing individual people's names, so I could not look up headlines of named RN figures one by one. Coverage of "famous" community engineers on LinkedIn is therefore thin; the blog-byline list partly fills this gap.
> - Below, people are referred to by role and company. The URL is the source.

## What exact headline formats appear most often?

### Takeaway
In this sample the most common LinkedIn formats are (1) a **bare role title** ("Senior React Native Engineer"), (2) **"Role @ Company"** ("Senior Software Engineer @ Infinite Red", "SDE 2 @ Flipkart") and (3) **pipe- or double-pipe-separated keyword stacks** ("Software Engineer || React Native || ReactJS || ..."). Engineers at RN-focused and top companies use "Role @ Company" almost every time (55 of 56 reactnative.dev bylines). Keyword stacks show up mostly among service-company and freelance engineers, many of them in India.

### Cited Findings

**Group A: RN community, RN-focused companies, global product companies (LinkedIn)**

| # | Headline (verbatim) | Who / where | Tag | Source |
|---|---|---|---|---|
| A1 | "Senior Software Engineer @ Infinite Red" | Engineer at Infinite Red | [H] | [LinkedIn](https://www.linkedin.com/in/uliana-heron-4ab55a157/) |
| A2 | "Senior Software Engineer @ Coinbase" | Engineer at Coinbase (RN-related search hit) | [H] | [LinkedIn](https://www.linkedin.com/in/vrushabh-jambhulkar/) |
| A3 | "Senior Software Engineer \| Mobile Engineer \| React Native" | Senior mobile engineer, lists Expo in skills | [H] | [LinkedIn](https://www.linkedin.com/in/shaquillehinds/) |
| A4 | "Software Engineer / React Prague Organizer / OSS" | RN engineer who also organizes a meetup | [H] | [LinkedIn](https://www.linkedin.com/in/petr-chalupa/) |
| A5 | "React / React Native developer" | Developer at Callstack, Poland (snippet: "React / React Native developer · Experience: Callstack") | [H] | [LinkedIn](https://www.linkedin.com/in/agata-kosior/) |
| A6 | "Senior React Native Engineer" | Senior RN engineer (5+ yrs per snippet) | [H] | [LinkedIn](https://www.linkedin.com/in/vtabunov/) |
| A7 | "Senior React Native Engineer" | Senior RN engineer | [H] | [LinkedIn](https://www.linkedin.com/in/anmolpandey/) |
| A8 | "Senior React Native Engineer" | Senior RN engineer, Spanish-language profile, uses Expo | [H] | [LinkedIn](https://www.linkedin.com/in/cesar-rivas-8672a8125/) |
| A9 | "Senior React-Native developer (8+ Years)" (with a 📲 emoji before the name) | Senior RN/Expo developer | [H] | [LinkedIn](https://www.linkedin.com/in/eduardkramarenko/) |
| A10 | "Senior Mobile Engineer \|\| React Native \|\| Android/iOS Developer \|\| Javascript \|\| Typescript \|\| Crypto \|\| Healthcare \|\| Finance \|\| Travel \|\| Georgian Grad \|\| Contributed in Top Startup's" | Senior mobile engineer | [H] | [LinkedIn](https://www.linkedin.com/in/jay-ghodasara-ab1190107/) |
| A11 | "Senior Mobile Engineer" | Senior mobile engineer, Swift/Kotlin focus | [H] | [LinkedIn](https://www.linkedin.com/in/ian-schoenrock-045268122/) |
| A12 | "React Native, ReactJs Engineer" | RN engineer | [H] | [LinkedIn](https://www.linkedin.com/in/mouhibsahloul/) |
| A13 | "Senior React Native software engineer" | Senior RN engineer who says in posts that he became a Re.Pack maintainer | [H] | [LinkedIn](https://www.linkedin.com/in/vitaly-kora/) |
| A14 | "React Native Developer" | RN dev; experience lists "Open Source Contributor - React Native" at Expensify (2024) | [H] | [LinkedIn](https://www.linkedin.com/in/andreasnw/) |
| A15 | "React Native Developer" | RN developer | [H] | [LinkedIn](https://www.linkedin.com/in/barnabas-matthew/) |
| A16 | "React and React native expert" | RN developer | [H] | [LinkedIn](https://www.linkedin.com/in/nabendupauldev/) |
| A17 | "Software Engineer React" | Engineer at a Coinbase-related search hit | [H] | [LinkedIn](https://www.linkedin.com/in/yerkinmm/) |
| A18 | "Engineer Codewala" | Senior RN engineer (per post) with a personal-brand headline | [H] | [LinkedIn](https://www.linkedin.com/in/gauravbhadauria1995/) |
| A19 | "React Native Developer - Yalantis" | RN developer at an agency | [T?] | [LinkedIn](https://www.linkedin.com/in/kuchvark/) |

**Group B: India-based RN / mobile and frontend engineers, product companies and startups (LinkedIn)**

| # | Headline (verbatim) | Who / where | Tag | Source |
|---|---|---|---|---|
| B1 | "SDE 2 @ Flipkart" | SDE 2 at Flipkart | [H] | [LinkedIn](https://www.linkedin.com/in/piyush-soni-39656b197/) |
| B2 | "SDE 2 - Frontend @Jiohotstar" | Frontend SDE 2 at JioHotstar | [H] | [LinkedIn](https://in.linkedin.com/in/manish-nandwani-9a2267117) |
| B3 | "SDE-3 at Dream11" | Mobile engineer at Dream11 (earlier iOS and RN at BookMyShow per snippet) | [H]/[T?] | [LinkedIn](https://www.linkedin.com/in/rajat-soni-644a09b6/) |
| B4 | "SDE 3 - iOS @Walmart" | iOS engineer at Walmart Global Tech India; RN in skills | [H] | [LinkedIn](https://www.linkedin.com/in/yogesh-singh-negi-170b56103/) |
| B5 | "SDE-3 (Backend) at Swiggy" | Backend at Swiggy (not mobile; format reference only) | [H]/[T?] | [LinkedIn](https://in.linkedin.com/in/shivam-rustagi-995033159) |
| B6 | "Senior Mobile Application Developer \| Android (Java, Kotlin) \| React Native (TypeScript)" | Senior mobile dev, Jaipur | [H] | [LinkedIn](https://www.linkedin.com/in/s-u-n-i-l--k-u-m-a-r/) |
| B7 | "Software Engineer \|\| React Native \|\| ReactJS \|\| NextJS \|\| Redux \|\| Javascript \|\| TypeScript \|\| NodeJS \|\| ExpressJS" | Software engineer, India | [H] | [LinkedIn](https://www.linkedin.com/in/akash-nagar-7823a9217/) |
| B8 | "Sr. Software Engineer • React Native > Android > IOS • React JS" | Senior engineer, India | [H] | [LinkedIn](https://www.linkedin.com/in/dip-pathak-1890a6187/) |
| B9 | "Sr. React native developer (7.5+ years exp.)" | Senior RN dev, Chandigarh | [H] | [LinkedIn](https://www.linkedin.com/in/singhagam1/) |
| B10 | "React Native" | RN dev, India | [H] | [LinkedIn](https://www.linkedin.com/in/ayush-raikwar-a7031a186/) |
| B11 | "Advance Software Engineer @ intelliflo" | Engineer at UK fintech intelliflo, India-based | [H] | [LinkedIn](https://www.linkedin.com/in/hritikkumar2905/) |
| B12 | "Senior React Native Engineer" | Senior RN engineer, India | [H] | [LinkedIn](https://www.linkedin.com/in/ashish-kumar-pal-2a6954188/) |
| B13 | "Mobile App Developer" | Mobile dev, India | [H] | [LinkedIn](https://www.linkedin.com/in/gowthamjagan/) |
| B14 | "Senior Frontend Engineer" | Frontend engineer (snippet: 4+ yrs web and mobile, Paytm) | [H] | [LinkedIn](https://in.linkedin.com/in/shivam-garg-5487a0191) |
| B15 | "Senior Software Engineer" | India product engineer | [H]/[T?] | [LinkedIn](https://in.linkedin.com/in/niskuldeep) |
| B16 | "Software Engineer - React Native Developer - Peerbits" | RN dev at an Ahmedabad agency | [T?] | [LinkedIn](https://www.linkedin.com/in/asgarbhojani/) |
| B17 | "React Native Developer / React js developer - Bajaj Technology Services" | RN dev, Pune | [T?] | [LinkedIn](https://www.linkedin.com/in/samadhan-markad-229938212/) |
| B18 | "Software Developer React Native - Reliable Group" | RN dev | [T?] | [LinkedIn](https://www.linkedin.com/in/prathamesh-sagvekar/) |
| B19 | "React Native Developer - Web Infotech" | RN dev, Assam | [T?] | [LinkedIn](https://www.linkedin.com/in/suman-jyoti-phukan-8309a92a7/) |
| B20 | "Mobile Application Developer - ExeLance IT" | Mobile dev, Surat | [T?] | [LinkedIn](https://www.linkedin.com/in/parthil-savaliya-955105250/) |
| B21 | "Software development engineer - Razorpay" | Engineer at Razorpay, praised in a recommendation as an RN app developer | [T?] | [LinkedIn](https://in.linkedin.com/in/satvikpadhiyar) |
| B22 | "SDE 2 - Zepto" / "SDE-2 - Zepto" (x2) | SDE 2s at Zepto (snippets show backend/Python work) | [T?] | [LinkedIn 1](https://www.linkedin.com/in/siddhant-jain-2604/), [2](https://www.linkedin.com/in/sp4227abc/?_l=en), [3](https://www.linkedin.com/in/harsh-dohare-3932b1131/?_l=en) |
| B23 | "SDE 2 - Flipkart" / "SDE-2 - Flipkart" | SDE 2s at Flipkart | [T?] | [LinkedIn 1](https://www.linkedin.com/in/yashshree-nigudkar-77b060183/), [2](https://www.linkedin.com/in/tribhav-chaudhary-8484b41aa/) |
| B24 | "Product Engineer - 1 - JUSPAY" | Engineer at Juspay | [T?] | [LinkedIn](https://in.linkedin.com/in/bhaveshgoyal182) |
| B25 | "Software Engineer III - Walmart Global Tech India" | Engineer at Walmart India | [T?] | [LinkedIn](https://www.linkedin.com/in/sameeksha-rathi-7a0164141/) |

**Comparison set: reactnative.dev blog author bylines (not LinkedIn, but self-descriptions of core RN engineers)**
- 56 authors are listed. Nearly all use **"Role @ Company"**, for example "Software Engineer @ Meta" (most Meta RN team members, e.g. the New Architecture / core engineers), "Senior Software Engineer @ Microsoft", "Software Engineer @ Shopify", "Software Engineer @ Expo", "Software Engineer @ Software Mansion", "Software Engineer @ Callstack", "Software Engineer @ Coinbase", "Software Engineer @ Infinite Red", "Software Engineer @ Dream11", "Lead Mobile Engineer @ Brigad", "Head of Technology @ Callstack", "CTO and Co-Founder @ Callstack", "Head of Mobile (UK) @ Theodo", "Engineering Manager @ Meta" — [reactnative.dev/blog/authors](https://reactnative.dev/blog/authors)
- Exceptions: "Former Developer Advocate @ Facebook" and "Former Engineer @ Facebook" (the "former"/ex- pattern), and one descriptive line, "GAAD Pledge Open Source Accessibility Community Manager for React Native". There are no skills lists and no sentences — [reactnative.dev/blog/authors](https://reactnative.dev/blog/authors)
- Elsewhere, a company page describes a Meta RN engineer as "Software Engineer @Meta" and "Software Engineer in the React team @ Meta" (as quoted by the search tool) — [intch.org](https://intch.org/company/truelayer)

**Templates from career-advice sites (NOT real people, for contrast only)**
- "Mobile App Developer | React Native Enthusiast | Turning Concepts into High-Performance Apps" — [Teal mobile app developer guide](https://tealhq.com/linkedin-guides/mobile-app-developer)
- "Lead Android Developer | Specializing in Kotlin & Java | Building Seamless Mobile Experiences" — [Teal Android guide](https://tealhq.com/linkedin-guides/android-developer)
- One advice source gives the formula "Role + Who You Help + Proof or Keyword" — [Draftly](https://draftly.substack.com/p/best-linkedin-headline-examples-and)

### Inferences
- **Tally of clearly self-written [H] LinkedIn headlines (n ≈ 33, Groups A+B):**
  - Bare role title, sometimes with a qualifier ("Senior React Native Engineer", "React Native Developer", "Mobile App Developer"): about 15 (~45%)
  - "Role @ Company" or "Role at Company" (A1, A2, B1-B5, B11): about 8 (~25%)
  - Separator-based keyword stack using `|`, `||`, `•`, `/` (A3, A4, A10, B6, B7, B8, plus the "React / React Native" style A5, A12): about 7-8 (~22%)
  - Role + years-of-experience parenthetical (A9, B9): 2 (~6%)
  - Personal-brand phrase (A18 "Engineer Codewala"): 1
  - Sentence-style or "Helping X do Y": **0 observed**
- Engineers at Meta, Expo, Callstack, Software Mansion, Infinite Red, Shopify and Microsoft (blog bylines plus LinkedIn A1, A2) overwhelmingly use the short "Role @ Company" form. The well-known company *is* the proof.
- Long `||` keyword stacks (A10, B7) come mainly from engineers at smaller or service companies. None appeared from engineers at the top RN companies in this sample.
- In India, product-company engineers (Flipkart, JioHotstar, Dream11, Walmart India, Swiggy) mostly use the company's level code in the headline ("SDE 2", "SDE-3", "SDE 3 - iOS") plus "@Company" or "at Company", not a tech stack.

### Gaps
- No verbatim LinkedIn headlines were found for the specific RN community figures (Meta RN core, Expo, Software Mansion staff, Discord, Amazon, Shopify mobile), because LinkedIn blocks fetches and the search tool refused named-person queries. Blog bylines are a proxy, not the same field.
- No React Native–confirmed headlines were found for CRED, Groww, Meesho, PhonePe, Zomato, Atlassian India or Microsoft India. Searches for those companies returned backend or frontend profiles, or none at all.
- The sample is small (~33 clear headlines) and comes from what the search engine surfaced, so the proportions are rough.

## How many keywords/skills do they list, and which ones?

### Takeaway
Most headlines in the sample list **0-1 technology keywords**, usually just "React Native" built into the role title. Keyword-stack headlines list **3 to 9 items**. TypeScript, Android, iOS, ReactJS and JavaScript are the usual companions. Nobody in the sample named "Expo", "New Architecture", Swift or Kotlin in the headline itself, with one exception: "Android (Java, Kotlin)".

### Cited Findings
- 3 segments: "Senior Software Engineer | Mobile Engineer | React Native" — [LinkedIn](https://www.linkedin.com/in/shaquillehinds/)
- 3 segments with nested skills: "Senior Mobile Application Developer | Android (Java, Kotlin) | React Native (TypeScript)" — [LinkedIn](https://www.linkedin.com/in/s-u-n-i-l--k-u-m-a-r/)
- 4 tech terms after the role: "Sr. Software Engineer • React Native > Android > IOS • React JS" — [LinkedIn](https://www.linkedin.com/in/dip-pathak-1890a6187/)
- 9 tech terms: "Software Engineer || React Native || ReactJS || NextJS || Redux || Javascript || TypeScript || NodeJS || ExpressJS" — [LinkedIn](https://www.linkedin.com/in/akash-nagar-7823a9217/)
- 11 segments mixing tech, industry domains and credentials: "Senior Mobile Engineer || React Native || Android/iOS Developer || Javascript || Typescript || Crypto || Healthcare || Finance || Travel || Georgian Grad || Contributed in Top Startup's" — [LinkedIn](https://www.linkedin.com/in/jay-ghodasara-ab1190107/)
- 2 frameworks only: "React Native, ReactJs Engineer" — [LinkedIn](https://www.linkedin.com/in/mouhibsahloul/); "React / React Native developer" — [LinkedIn](https://www.linkedin.com/in/agata-kosior/)
- Platform as the specialization: "SDE 3 - iOS @Walmart" — [LinkedIn](https://www.linkedin.com/in/yogesh-singh-negi-170b56103/)
- Expo shows up in profile skills or body text, not in headlines. Examples: the profile with headline "Senior Software Engineer | Mobile Engineer | React Native" lists Expo among skills ([LinkedIn](https://www.linkedin.com/in/shaquillehinds/)), and the "Senior React-Native developer (8+ Years)" profile mentions React Native/Expo in its body ([LinkedIn](https://www.linkedin.com/in/eduardkramarenko/)).
- An advice site recommends keywords such as "Flutter," "React Native," or "Mobile Architecture" for discoverability — [Teal](https://tealhq.com/linkedin-guides/mobile-developer). Starting with the job title helps recruiters find you in LinkedIn search — [Resume Worded](https://resumeworded.com/linkedin-samples/software-engineer-linkedin-headline-examples)

### Inferences
- Typical counts: bare-title and "@ Company" headlines carry 0-1 tech keyword. Compact stacks carry 2-4 ("| Mobile Engineer | React Native", "Android (Java, Kotlin) | React Native (TypeScript)"). Long stacks carry 8-11, which looks more like keyword stuffing than signal.
- Keyword frequency in this sample, roughly: React Native (almost all) > Android / iOS ≈ TypeScript ≈ React/ReactJS > JavaScript > Kotlin, Java, Redux, NextJS, NodeJS (1 each). Expo, New Architecture, Fabric/TurboModules, Swift and Reanimated did not appear in any headline found.

### Gaps
- No headline was found that mentions "New Architecture", "Expo", "Reanimated" or "Swift" verbatim. That does not prove such headlines don't exist; it may be a limit of the search sample.

## Do mid-level engineers include their company, and which role label do they use?

### Takeaway
Engineers at well-known product companies usually do include the company, as "@ Company" / "@Company" / "at Company", and use the **company's internal title** ("SDE 2", "SDE-3", "Software Engineer III", "Senior Software Engineer"), not "React Native Developer". "React Native Developer" or "React Native Engineer" as the headline title is most common among agency, freelance and service-company engineers. At top product companies the role is generic ("Software Engineer") and the platform appears only as a qualifier, if at all ("SDE 3 - iOS", "SDE 2 - Frontend").

### Cited Findings
- Product-company format with the company named: "SDE 2 @ Flipkart" — [LinkedIn](https://www.linkedin.com/in/piyush-soni-39656b197/); "SDE 2 - Frontend @Jiohotstar" — [LinkedIn](https://in.linkedin.com/in/manish-nandwani-9a2267117); "SDE-3 at Dream11" — [LinkedIn](https://www.linkedin.com/in/rajat-soni-644a09b6/); "SDE 3 - iOS @Walmart" — [LinkedIn](https://www.linkedin.com/in/yogesh-singh-negi-170b56103/); "Advance Software Engineer @ intelliflo" (India-based engineer at a UK company) — [LinkedIn](https://www.linkedin.com/in/hritikkumar2905/)
- RN-focused companies: "Senior Software Engineer @ Infinite Red" — [LinkedIn](https://www.linkedin.com/in/uliana-heron-4ab55a157/); blog bylines "Software Engineer @ Expo", "Software Engineer @ Callstack", "Software Engineer @ Software Mansion" — [reactnative.dev](https://reactnative.dev/blog/authors)
- An India-based RN engineer at Dream11 is listed as "Software Engineer @ Dream11", not "React Native Developer" — [reactnative.dev](https://reactnative.dev/blog/authors)
- "React Native Developer" or "React Native Engineer" as the title: A6-A8, A14, A15, B12 (see tables above); "Senior React Native Engineer" appears 4 times in the sample — e.g. [LinkedIn](https://www.linkedin.com/in/vtabunov/), [LinkedIn](https://www.linkedin.com/in/ashish-kumar-pal-2a6954188/)
- "Mobile Engineer" wording: "Senior Mobile Engineer" — [LinkedIn](https://www.linkedin.com/in/ian-schoenrock-045268122/); "Lead Mobile Engineer @ Brigad" (byline) — [reactnative.dev](https://reactnative.dev/blog/authors); "Mobile App Developer" — [LinkedIn](https://www.linkedin.com/in/gowthamjagan/)
- Hybrid "Software Engineer + RN" wording: "Software Engineer - React Native Developer - Peerbits" [T?] — [LinkedIn](https://www.linkedin.com/in/asgarbhojani/); "Software Developer React Native - Reliable Group" [T?] — [LinkedIn](https://www.linkedin.com/in/prathamesh-sagvekar/). No instance of the exact form "Software Engineer (React Native)" was found.

### Inferences
- Role-label counts across the LinkedIn sample, roughly: "Software Engineer / SDE / Senior Software Engineer" family ~15; "React Native Developer/Engineer" family ~11; "Mobile Engineer / Mobile (App/Application) Developer" ~5.
- The pattern suggests a status signal: at recognisable product companies the company name does the work, so the title stays generic; outside them, the tech-specific title ("React Native Developer") does the work.

### Gaps
- There was not enough data to confirm years of experience (2-6 yrs) for most Group B examples. Level codes (SDE 2 ≈ 2-5 yrs in Indian product companies) are an indirect proxy only.

## How common are sentence-style / "Helping X do Y" headlines versus keyword or pipe style?

### Takeaway
In this sample, sentence-style and "Helping X do Y" headlines were **essentially absent (0 of ~33)** among real RN and mobile engineers, strong or otherwise. They show up only in career-advice templates. Rough split: ~70% short role or "Role @ Company", ~22% separator/keyword stacks, ~6% role + years, ~3% personal brand, 0% sentence or "Helping".

### Cited Findings
- No real profile in any search surfaced a "Helping ..." or full-sentence headline (see all tables above).
- Value-statement fragments appear in advice-site templates, for example "Turning Concepts into High-Performance Apps" and "Building Seamless Mobile Experiences" — [Teal](https://tealhq.com/linkedin-guides/mobile-app-developer), [Teal](https://tealhq.com/linkedin-guides/android-developer). Draftly also recommends "Role + Who You Help + Proof or Keyword" — [Draftly](https://draftly.substack.com/p/best-linkedin-headline-examples-and)
- Search snippets sometimes show sentence-style self-descriptions, but in the **About** text, not the headline. Example: one Callstack engineer's About opens "I'm a senior react native developer with a passion for software development at…" — [LinkedIn](https://www.linkedin.com/in/wiktor-jaszczuk/). A Juspay engineer's snippet reads "I am a Software Engineer at Juspay focused on building scalable, pixel-perfect frontend…" (headline vs About is not clear from the snippet) — [LinkedIn](https://in.linkedin.com/in/bhaveshgoyal182)

### Inferences
- Among the strongest engineers (Meta, Expo, Callstack, SWM, Microsoft, Shopify), self-descriptions are terse "Role @ Company". "Helping X do Y" looks like a creator, consultant or job-seeker pattern, not a senior-IC pattern.

### Gaps
- Because of the search-engine sampling, sentence headlines (which are longer and may be truncated in titles) could be under-represented.

## Do they use short proof fragments, and how are they phrased?

### Takeaway
Yes, but sparingly. Proof is added as a **noun-phrase fragment after a separator, or as a parenthetical**, never as a sentence. The forms seen are years of experience in brackets, community roles ("React Prague Organizer", "OSS"), "Contributed in Top Startup's", "Georgian Grad", and "Former Role @ Company". No headline in the sample used "Ex-Company" or "Contributor to react-native-xyz" verbatim. OSS proof (maintainer or contributor) shows up in posts and Experience entries instead.

### Cited Findings
- Community or OSS fragment: "Software Engineer / React Prague Organizer / OSS" — [LinkedIn](https://www.linkedin.com/in/petr-chalupa/)
- Years parenthetical: "Senior React-Native developer (8+ Years)" — [LinkedIn](https://www.linkedin.com/in/eduardkramarenko/); "Sr. React native developer (7.5+ years exp.)" — [LinkedIn](https://www.linkedin.com/in/singhagam1/)
- Domain and credential fragments: "|| Crypto || Healthcare || Finance || Travel || Georgian Grad || Contributed in Top Startup's" — [LinkedIn](https://www.linkedin.com/in/jay-ghodasara-ab1190107/)
- "Former" pattern (bylines): "Former Developer Advocate @ Facebook", "Former Engineer @ Facebook" — [reactnative.dev](https://reactnative.dev/blog/authors)
- OSS proof outside the headline: an engineer with headline "Senior React Native software engineer" announced in a post that he became a Re.Pack maintainer — [LinkedIn](https://www.linkedin.com/in/vitaly-kora/). A "React Native Developer" lists "Open Source Contributor - React Native" at Expensify (Feb-Mar 2024) as an Experience entry — [LinkedIn](https://www.linkedin.com/in/andreasnw/). Another profile says in its text that it maintains the library react-native-ultrastore — [LinkedIn](https://www.linkedin.com/in/abdul-samad71/)
- A search snippet described one Zepto SDE-2 as "ex-Flipkart" and another as "ex-PhonePe", but it was unclear whether that text came from the headline or from the experience section — [LinkedIn](https://www.linkedin.com/in/sp4227abc/?_l=en), [LinkedIn](https://www.linkedin.com/in/harsh-dohare-3932b1131/?_l=en)

### Inferences
- Proof fragments are phrased as noun phrases with no verbs ("React Prague Organizer", "OSS", "(8+ Years)"), or as "Former X @ Y". This fits the dominant terse style.
- "Building X at Y" phrasing was not observed in real headlines in this sample.

### Gaps
- No verbatim "Ex-Microsoft", "ex-Flipkart" or "Contributor to react-native-reanimated" style headline was confirmed. That needs direct LinkedIn access or a larger sample.
- Conference speaker pages (React India past-speakers, App.js Conf) could not be read: the React India page did not render a speaker list to the fetcher, and App.js redirected to appjs.swmansion.com, which was not fetched. Those bios remain an unexplored source.
