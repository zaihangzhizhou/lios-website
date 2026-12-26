import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const site = 'https://zaihangzhizhou.github.io';
const base = '/lios-website';

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: 'LIOS',
      description:
        '面向 RISC-V 64 位的宏内核操作系统，内核提供 Linux 兼容 ABI，用户态使用 BusyBox、glibc、dpkg 和 apt。',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      logo: {
        src: './public/brand/lios-mark.png',
        alt: 'LIOS',
      },
      favicon: '/favicon.png',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/zaihangzhizhou/LIOS',
        },
      ],
      customCss: ['./src/styles/starlight.css'],
      expressiveCode: {
        themes: {
          light: 'github-light',
          dark: 'github-dark',
        },
      },
      sidebar: [
        {
          label: '入门',
          items: [
            { label: '概览', link: '/docs/' },
            { label: '构建与启动', link: '/docs/getting-started/' },
            { label: '发布版本', link: '/docs/releases/' },
            { label: '路线图', link: '/docs/roadmap/' },
          ],
        },
        {
          label: '系统',
          items: [
            { label: '架构', link: '/docs/architecture/' },
            { label: '构建系统', link: '/docs/build-system/' },
            { label: '软件包管理', link: '/docs/package-management/' },
          ],
        },
        {
          label: '使用',
          items: [
            { label: '使用指南', link: '/docs/user-guide/' },
            { label: '常见问题', link: '/docs/faq/' },
          ],
        },
        {
          label: '项目',
          items: [{ label: '开发', link: '/docs/development/' }],
        },
      ],
      components: {
        Footer: './src/components/DocsFooter.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:locale', content: 'zh_CN' },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: `${site}${base}/og-image.png`,
          },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#05080f' },
        },
      ],
    }),
  ],
});
