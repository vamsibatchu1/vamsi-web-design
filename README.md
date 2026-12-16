# Vamsi Web Design

A portable design skill for turning a short brief into an original, responsive website. It combines editorial art direction with a practical review checklist for the entire visitor journey.

**[Open the standalone skill](SKILL.md)** · **[Review a design](REVIEW-CHECKLIST.md)** · **[Try a brief](templates/examples.md)**

## Use it with a short prompt

Download [SKILL.md as plain Markdown](https://raw.githubusercontent.com/vamsibatchu1/vamsi-web-design/main/SKILL.md), attach it to a chat or paste its contents, then give the project brief. The file includes the design and review process. It works independently of the folders.

> Follow Vamsi Web Design. Build a landing page for a weekend bookbinding class. I only have a logo. Help first-time visitors see what they’ll make and choose a session. Keep booking local for the demo.

> Use Vamsi Web Design to critique these three pages. Tell me where the layouts feel interchangeable and suggest a different composition for the weakest one. Leave the code untouched.

> Use Vamsi Web Design to write a standalone recreation brief for this store. Include the phone layout, product states and checkout recovery. Someone else will build it from text alone.

## Use the complete skill

Clone the repository into a new folder named `vamsi-web-design` inside your tool’s skills directory, or download and extract the repository ZIP and rename the extracted folder. Keep `SKILL.md` at the top level. In a project without skill discovery, ask the assistant to read that file and use the relevant guides. Follow your host’s own instructions for enabling skills.

```sh
git clone https://github.com/vamsibatchu1/vamsi-web-design.git
```

| Part | What it adds |
| --- | --- |
| [SKILL.md](SKILL.md) | The design process and a compact review pass for a single-file upload |
| [REVIEW-CHECKLIST.md](REVIEW-CHECKLIST.md) | A reusable checklist with category-specific walkthroughs |
| [references](references/) | 22 guides on research, brand systems, layout, content, commerce, portfolios, motion and testing |
| [templates](templates/) | Sample prompts, project brief, page composition, asset inventory and review record |
| [scripts](scripts/) | Optional local screenshot, responsive layout and image reuse checks |

The instructions are plain Markdown. No model account, API key, framework or browser plugin is required to read them. A host needs the relevant capabilities to browse, edit files or run a build. The optional checks use an existing Node.js project with Playwright and Chromium. See [browser checks](references/quality.md) before running them on a trusted local preview.

Keep client material, credentials and private reference boards out of public projects. A design review does not establish asset rights or authorise deployment.
