import{j as s}from"./index-IJkFOgcx.js";function r(n){const e={h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...n.components},{Diagram:t}=e;return t||a("Diagram"),s.jsxs(s.Fragment,{children:[s.jsx(e.h2,{children:"Overview"}),`
`,s.jsxs(e.p,{children:[s.jsx(e.strong,{children:"Thai Legal Knowledge Graph"})," turns public Thai legal documents into data that people and AI assistants can search. Airflow collects the documents, reads them, and extracts their structure. The results feed a graph of how laws connect, and a database of documents, people and roles."]}),`
`,s.jsx(e.p,{children:"The system is in active development. The diagram shows the target design, and some parts are still being built."}),`
`,s.jsx(e.h2,{children:"System Diagram"}),`
`,s.jsx(t,{src:"/diagrams/legal-knowledge-graph.excalidraw",caption:"Target design: from public documents to searchable legal data"}),`
`,s.jsx(e.h2,{children:"How it works"}),`
`,s.jsx(e.h3,{children:"Stage 1: Collect"}),`
`,s.jsx(e.p,{children:"Airflow jobs check legal websites for new items, skip what is already stored, and download the web pages, text and PDFs. Each file is validated and registered with its source and version. Files go to MinIO and the catalog goes to PostgreSQL."}),`
`,s.jsx(e.h3,{children:"Stage 2: Read and extract"}),`
`,s.jsx(e.p,{children:"Text comes from the PDF's own text layer when it is usable, and from OCR when the page is a scan. Two extractors then work on it:"}),`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"Thai law parser:"})," rule-based, for sections, clauses and references between laws"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"LLM extraction:"})," for people, roles and events written in free text"]}),`
`]}),`
`,s.jsx(e.p,{children:"Records are validated and linked to their source before they are loaded."}),`
`,s.jsx(e.h3,{children:"Stage 3: Search"}),`
`,s.jsx(e.p,{children:"Neo4j holds how laws, versions and sections connect. PostgreSQL holds documents, people, roles and events. In the target design, one search API sits in front of both. The search app calls it directly, and an MCP server turns it into tools for an AI chat assistant."}),`
`,s.jsx(e.h2,{children:"Design decisions"}),`
`,s.jsxs(e.p,{children:[s.jsx(e.strong,{children:"Rules where the text is regular, LLMs where it isn't."})," Thai laws follow a strict structure, so a parser handles them predictably. Names and roles appear in many phrasings, which is where an LLM helps."]}),`
`,s.jsxs(e.p,{children:[s.jsx(e.strong,{children:"Every record keeps its source."})," Each record carries its source document and version, so a result can be checked against the original."]}),`
`,s.jsxs(e.p,{children:[s.jsx(e.strong,{children:"One API behind the AI and the app."})," Search rules and access checks live in one place, so both give consistent results and the MCP server needs no database credentials."]}),`
`,s.jsxs(e.p,{children:[s.jsx(e.strong,{children:"Pipelines that recover."})," Checkpoints let a stopped run continue where it left off. Monitoring compares stored data with the source to find gaps, and a daily report lists new files, failures and retries."]})]})}function o(n={}){const{wrapper:e}=n.components||{};return e?s.jsx(e,{...n,children:s.jsx(r,{...n})}):r(n)}function a(n,e){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{o as default};
