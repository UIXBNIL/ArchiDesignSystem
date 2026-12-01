import type { Preview } from '@storybook/react-vite';
import '../src/index.css';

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
      storySort: {
        order: [
          'Getting Started',
          'Theme Variables & Tokens',
          'Changelog',
          'Component',
          [
            'Avatar',
            ['Docs', 'Default', 'Formal', 'Casual', 'Guidelines'],
            'Banner',
            ['Docs', 'Default', 'Formal', 'Casual', 'Text Overflow', 'Guidelines'],
            'Icon',
            ['Docs', 'Default', 'Styles', 'Core Figma Icons', 'Icon Gallery (2,122)'],
          ],
        ],
      },
    },
    layout: 'padded',
  },
};

export default preview;
