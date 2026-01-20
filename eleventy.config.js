import * as sass from "sass"
import fs from "fs"
import eleventyNavigationPlugin from "@11ty/eleventy-navigation"

export default function(eleventyConfig) {
    // Passthrough copy for static assets
    eleventyConfig.addPassthroughCopy({"public": "."})

    // Compile SCSS before build
    eleventyConfig.on("eleventy.before", ({ dir, runMode, outputMode }) => {
        // Define input source folder
        eleventyConfig.setInputDirectory("content")
        
        // Clean output folder
        fs.rmSync('_site', { recursive: true, force: true })

        // Create CSS directory
        fs.mkdirSync('_site/css', { recursive: true })

        // Compile SCSS
        const result = sass.compile('./_styles/styles.scss', { style: 'compressed' })
        fs.writeFileSync('./_site/css/styles.css', result.css)
    })

    // Watch SCSS source files for changes
    eleventyConfig.addWatchTarget("_styles")

    // Wath public folder for changes
    eleventyConfig.addWatchTarget("public")

    // Add Navigation Plugin
    eleventyConfig.addPlugin(eleventyNavigationPlugin)

    return eleventyConfig
}
