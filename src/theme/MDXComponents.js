/**
 * Makes <InternalOnly> and <CustomerOnly> available in every .mdx file
 * without an import line. See src/components/Edition.jsx.
 */
import MDXComponents from '@theme-original/MDXComponents';
import {InternalOnly, CustomerOnly} from '@site/src/components/Edition';

export default {
  ...MDXComponents,
  InternalOnly,
  CustomerOnly,
};
