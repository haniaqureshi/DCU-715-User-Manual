// ============================================================
// Author:  Javeria Qureshi (on behalf of Hania Qureshi)
// Date:    November 14, 2026
// Purpose: Shows or hides content depending on which edition is
//          being built. Use it in any .mdx file without importing:
//
//            <InternalOnly>
//            Only ITR staff see this: the website and the
//            ITR Internal PDF.
//            </InternalOnly>
//
//            <CustomerOnly>
//            Only the printed Customer PDF shows this.
//            </CustomerOnly>
//
//          Leave a blank line after the opening tag and before the
//          closing tag so the Markdown inside still works.
//
//          The edition comes from customFields.edition in
//          docusaurus.config.js ("customer" only while
//          "yarn pdf:customer" runs; "internal" everywhere else).
// ============================================================

import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

function useEdition() {
  const { siteConfig } = useDocusaurusContext();
  return siteConfig.customFields?.edition === "customer" ? "customer" : "internal";
}

export function InternalOnly({ children }) {
  return useEdition() === "internal" ? <>{children}</> : null;
}

export function CustomerOnly({ children }) {
  return useEdition() === "customer" ? <>{children}</> : null;
}
