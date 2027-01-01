import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import {
  CANYON_PLAY_URL,
  CANYON_REPO_URL,
  CONTESTANTS,
  IN_THE_WORKSHOP,
  PREVIEWS,
  VIDEOS,
} from './src/data/builds.ts';
import { OWNER, PROJECTS, SOCIALS } from './src/data/profile.ts';

/* The site is drawn in the browser, so a reader without JavaScript (many search
   and AI crawlers, link previews) would otherwise see an empty page. This writes
   the same facts into the served HTML: link-preview tags, schema.org data and a
   <noscript> summary. index.html answers for every route, so it covers all of them. */

const SITE = OWNER.siteUrl;

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const absolute = (href: string) => (href.startsWith('/') ? SITE + href : href);

const link = (href: string, label: string) =>
  `<a href="${escape(absolute(href))}">${escape(label)}</a>`;

const list = (items: string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

const PERSON = {
  '@type': 'Person',
  '@id': `${SITE}/#tyler-eakes`,
  name: OWNER.name,
  jobTitle: OWNER.title,
  url: `${SITE}/about`,
  worksFor: { '@type': 'Organization', name: OWNER.company, url: SITE },
  sameAs: SOCIALS.filter((social) => social.external).map((social) => social.href),
};

const CANYON_CODE = {
  '@type': 'SoftwareSourceCode',
  name: 'Canyon Crossing',
  description: PROJECTS.find((project) => project.id === 'canyon-crossing')?.description,
  codeRepository: CANYON_REPO_URL,
  url: absolute(CANYON_PLAY_URL),
  license: 'https://opensource.org/license/mit',
  author: { '@id': PERSON['@id'] },
};

const VIDEO_LIST = {
  '@type': 'ItemList',
  name: 'Recent videos on The AI Renaissance',
  itemListElement: VIDEOS.map((video, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'VideoObject',
      name: video.title,
      description: video.summary,
      uploadDate: video.published,
      thumbnailUrl: absolute(video.thumb),
      url: `https://www.youtube.com/watch?v=${video.id}`,
      embedUrl: `https://www.youtube.com/embed/${video.id}`,
    },
  })),
};

function headTags(title: string, description: string) {
  const graph = [
    PERSON,
    { '@type': 'WebSite', name: 'The AI Renaissance', url: SITE, author: { '@id': PERSON['@id'] } },
    CANYON_CODE,
    VIDEO_LIST,
  ];
  const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  return [
    `<meta name="author" content="${escape(OWNER.name)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="The AI Renaissance" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE}/projects/the-ai-renaissance/lockup.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${data.replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

const PROFILE_LINKS = list(SOCIALS.map((social) => link(social.href, `${social.label}: ${social.handle}`)));

const CONTESTS = [
  `<h2>Engineering contests for AI models</h2>`,
  `<p>${CONTESTANTS.map((c) => escape(`${c.model} (${c.maker})`)).join(', ')} each design machines for the same challenge. A simulation decides who wins.</p>`,
  `<p>${link(CANYON_PLAY_URL, 'Play Canyon Crossing, the open-source test')} or ${link(CANYON_REPO_URL, 'read its code on GitHub')}.</p>`,
  `<h3>Coming to the channel</h3>`,
  list(PREVIEWS.map((item) => `<strong>${escape(item.title)}.</strong> ${escape(`${item.challenge} ${item.detail} ${item.facts.map((fact) => `${fact.label}: ${fact.text}`).join(' ')}`)}`)),
  `<h3>Still being built</h3>`,
  list(IN_THE_WORKSHOP.map((item) => `<strong>${escape(item.title)}.</strong> ${escape(item.challenge)}`)),
  `<h3>On YouTube now</h3>`,
  list(
    VIDEOS.map(
      (video) =>
        `${link(`https://www.youtube.com/watch?v=${video.id}`, video.title)} (${video.published}). ${escape(video.summary)}`
    )
  ),
].join('\n');

const BODY = [
  `<h1>${escape(OWNER.name)}, ${escape(OWNER.company)} and The AI Renaissance</h1>`,
  `<p>${escape(OWNER.summary)}</p>`,
  `<h2>Projects</h2>`,
  list(
    PROJECTS.map(
      (project) =>
        `<strong>${escape(project.name)}.</strong> ${escape(`${project.tagline} ${project.description}`)} ${project.links
          .map((item) => link(item.href, item.label))
          .join(', ')}`
    )
  ),
  CONTESTS,
  `<h2>Profiles</h2>`,
  PROFILE_LINKS,
].join('\n');

function fill(html: string) {
  // Both are already escaped in index.html.
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1];
  if (!title || !description) throw new Error('index.html needs a title and a description');
  return html
    .replace('</head>', () => `  ${headTags(title, description)}\n  </head>`)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root"></div>\n    <noscript>\n${BODY}\n    </noscript>`
    );
}

export function staticHead(): Plugin {
  return {
    name: 'static-head',
    apply: 'build',
    writeBundle(options) {
      const index = join(options.dir ?? 'dist', 'index.html');
      writeFileSync(index, fill(readFileSync(index, 'utf8')));
    },
  };
}
