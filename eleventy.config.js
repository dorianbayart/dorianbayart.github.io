import * as sass from 'sass'
import fs from 'fs'

const FONTS = 'node_modules/@fontsource-variable'

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    public: '.',
    [`${FONTS}/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2`]: 'fonts/jetbrains-mono.woff2',
    [`${FONTS}/jetbrains-mono/LICENSE`]: 'fonts/jetbrains-mono-OFL.txt',
  })

  eleventyConfig.on('eleventy.before', () => {
    fs.rmSync('_site', { recursive: true, force: true })
    fs.mkdirSync('_site/css', { recursive: true })
    const { css } = sass.compile('./_styles/styles.scss', { style: 'compressed' })
    fs.writeFileSync('./_site/css/styles.css', css)
  })

  eleventyConfig.addWatchTarget('_styles')
  eleventyConfig.addWatchTarget('public')

  // JSON that is safe inside a <script> element.
  eleventyConfig.addFilter('jsonScript', value => JSON.stringify(value).replace(/</g, '\\u003c'))
  eleventyConfig.addFilter('employer', job => job.client ? `${job.company}, for ${job.client}` : job.company)
  eleventyConfig.addFilter('bareUrl', url => url.replace(/^https:\/\/(www\.)?|\/$/g, ''))
  // Highlights the letters of "dba" in the name, like the 0xdba.dev logo: [D]orian [Ba]yart.
  eleventyConfig.addFilter('signature', name => {
    const letters = [...'dba']
    return [...name].map(c => c.toLowerCase() === letters[0] ? (letters.shift(), `<b>${c}</b>`) : c).join('')
  })
  eleventyConfig.addFilter('person', p => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    worksFor: { '@type': 'Organization', name: p.career[0].company },
    address: p.location,
    url: p.url,
    sameAs: p.links.map(link => link.url),
  }))

  return { dir: { input: 'content', includes: '../_includes', data: '../_data' } }
}
