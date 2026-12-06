// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const repo = 'https://github.com/wickjohn9054-commits/vh109-radio-setup-guide';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'VH-109 Radio Setup',
  tagline: 'Team 9609 guide to setting up Vivid-Hosting VH-109 radios',
  favicon: 'img/favicon.ico',

  url: 'https://wickjohn9054-commits.github.io',
  baseUrl: '/vh109-radio-setup-guide/',
  organizationName: 'wickjohn9054-commits',
  projectName: 'vh109-radio-setup-guide',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},

  // Diagrams live in the repo's top-level images/ folder so the README can use them too.
  staticDirectories: ['static', '../images'],

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: `${repo}/edit/main/website/`,
          showLastUpdateTime: true,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true}},
      navbar: {
        title: 'VH-109 Radio Setup',
        items: [
          {type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'Guide'},
          {
            href: 'https://frc-radio.vivid-hosting.net/',
            label: 'Vivid-Hosting docs',
            position: 'right',
          },
          {href: repo, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Guide',
            items: [
              {label: 'Before you start', to: '/before-you-start'},
              {label: 'Troubleshooting', to: '/troubleshooting'},
            ],
          },
          {
            title: 'Sources',
            items: [
              {label: 'Vivid-Hosting VH-109 docs', href: 'https://frc-radio.vivid-hosting.net/'},
              {
                label: 'WPILib: Programming your Radio',
                href: 'https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/radio-programming.html',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {label: 'GitHub', href: repo},
              {label: 'Word version (.docx)', href: `${repo}/raw/main/VH-109_Radio_Setup_Guide.docx`},
            ],
          },
        ],
        copyright: `FRC Team 9609. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['powershell', 'bash'],
      },
    }),
};

export default config;
