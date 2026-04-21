import { toString } from 'mdast-util-to-string';
import getReadingTime from 'reading-time';

export function remarkReadingTime() {
  return function (tree, { data }) {
    const text = toString(tree);
    const { minutes } = getReadingTime(text);
    // Round up, minimum 1 minute
    data.astro.frontmatter.readingTime = Math.max(1, Math.ceil(minutes));
  };
}
