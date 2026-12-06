// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  guide: [
    'index',
    'before-you-start',
    {
      type: 'category',
      label: 'Configure the radios',
      collapsed: false,
      items: ['robot-radio', 'access-point-radio', 'settings-reference'],
    },
    'power-cycle-and-test',
    'troubleshooting',
  ],
};

export default sidebars;
