import type { Preview } from '@storybook/react-vite';
import '../src/index.css';
import { setArchiIconBaseUrl } from '../src/components/Icon';

if (typeof window !== 'undefined') {
  setArchiIconBaseUrl(new URL('icons/material', window.location.href).href);
}

const preview: Preview = {
  parameters: {
    docs: {
      codePanel: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: (a, b) => {
        const topOrder = [
          'Getting Started',
          'Theme Variables & Tokens',
          'Changelog',
        ];
        const aTopIdx = topOrder.indexOf(a.title);
        const bTopIdx = topOrder.indexOf(b.title);
        if (aTopIdx !== -1 || bTopIdx !== -1) {
          if (aTopIdx === -1) return 1;
          if (bTopIdx === -1) return -1;
          return aTopIdx - bTopIdx;
        }

        if (a.title !== b.title) {
          return a.title.localeCompare(b.title, undefined, { numeric: true });
        }

        const aIsDocs = a.type === 'docs' || a.name === 'Docs';
        const bIsDocs = b.type === 'docs' || b.name === 'Docs';
        if (aIsDocs !== bIsDocs) return aIsDocs ? -1 : 1;

        const aIsDefault = a.name === 'Default';
        const bIsDefault = b.name === 'Default';
        if (aIsDefault !== bIsDefault) return aIsDefault ? -1 : 1;

        return a.name.localeCompare(b.name, undefined, { numeric: true });
      },
    },
    layout: 'padded',
  },
};

export default preview;
