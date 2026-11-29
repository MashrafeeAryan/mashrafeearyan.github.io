# Mashrafee Aryan — personal website

A soft blue-gray editorial portfolio with centered home / blogs / why / what / projects navigation, a portrait and a text-first work archive. Existing work categories and case studies retain their URLs and content in `portfolio.json`.

## Edit and build

Edit the content in `portfolio.json`, or the page templates in `build.mjs`. Run `node build.mjs` and `node check.mjs`. Commit the generated HTML together with source changes. No dependencies or build service are required.

GitHub Pages serves `main` from the repository root at https://mashrafeearyan.github.io/.

## Content and evidence

The supplied résumé informs experience summaries; public repositories and PR descriptions support project details. PR statuses were verified October 18, 2026 and are snapshots, not a live GitHub integration.

- NVIDIA MatX: https://github.com/NVIDIA/MatX/pull/1224 (merged), /1227 (merged), /1265 (open)
- AMD Iris: https://github.com/ROCm/iris/pull/581 (draft)
- Arrow: https://github.com/apache/arrow/pull/52580 (draft); #52579 is the earlier closed submission, not an additional achievement
- Pulse2BP: https://github.com/Break-Through-Tech/Microsoft-1A-educational-blood-pressure-estimation
- CrabShell: https://github.com/MashrafeeAryan/CrabShell
- RSC publication: https://pubs.rsc.org/en/content/articlehtml/2026/lp/d5lp00380f

Performance claims are scoped to their source: the 704× CUDA result is a project benchmark against its own single-threaded CPU implementation, not a general framework comparison. Résumé-reported experiment and application metrics are labeled accordingly. No unverified final Pulse2BP model score is claimed. Private research code has not been published or linked.

The publication is listed separately from the ASU internship. The original résumé PDF, phone number, and email have not been uploaded.

The original artwork is retained in assets but is not displayed in the new layout. The homepage portrait is the user-supplied image.

## Experience timeline logos

Logos identify the organizations and projects discussed; they do not imply endorsement. Original colors and proportions are retained. Sources: [MLH brand guidelines](https://www.mlh.com/brand-guidelines), [Apache Arrow visual identity](https://arrow.apache.org/visual_identity/), [Parquet logo](https://commons.wikimedia.org/wiki/File:Apache_Parquet_logo.svg), [NVIDIA](https://commons.wikimedia.org/wiki/File:NVIDIA_logo.svg), [AMD](https://commons.wikimedia.org/wiki/File:AMD_Logo.svg), [Microsoft](https://commons.wikimedia.org/wiki/File:Microsoft_icon.svg), [Cornell](https://commons.wikimedia.org/wiki/File:Cornell_University_seal.svg), and the [CampCrunch repository](https://github.com/MashrafeeAryan/CampCrunch). Other entries remain text-only. Third-party marks belong to their respective owners.

## Publishing a blog

Add an entry to `blog-posts.json` with a unique URL slug, ISO date, title, summary, category (`nvidia` or `parquet`), and article sections. Use paragraph and code blocks, with inline backticks for code. Run `node build.mjs` and `node check.mjs`, then commit the JSON and generated pages. The index is automatically sorted newest first and displays each project's logo in place of a photo. NVIDIA symbol from [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/nvidia.svg), in NVIDIA green; Parquet logo from the [Apache Parquet format repository](https://github.com/apache/parquet-format/blob/master/logo/parquet-logos_1.svg).

## Projects

`projects.json` contains selected public original repositories; `projects.mjs` renders their archive. Private repositories, forks and practice repositories are excluded. Run the existing build and check commands after updating the data.
