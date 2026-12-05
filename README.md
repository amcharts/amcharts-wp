# amCharts: Code-based Charts for WordPress

Add interactive [amCharts](https://www.amcharts.com/) charts and maps to WordPress posts and pages using a block, a shortcode or PHP.

- WordPress.org: https://wordpress.org/plugins/amcharts-charts-and-maps/
- User docs and changelog: [readme.txt](readme.txt)

## Releasing

1. Bump the version in `amcharts.php` (`@version`, `Version`, `Stable tag`, `AMCHARTS_VERSION`) and `readme.txt` (`Stable tag`), and add a changelog entry.
2. Commit and push to `master`.
3. Tag the commit with the version and push the tag:

   ```
   git tag 1.4.10
   git push origin 1.4.10
   ```

The [deploy workflow](.github/workflows/deploy.yml) publishes the tag to WordPress.org SVN, including the directory assets (icon, banner, screenshots) in `.wordpress-org/`.
