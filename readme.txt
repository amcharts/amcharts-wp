=== amCharts: Code-based Charts ===
Contributors: amcharts, martynasma
Tags: charts, maps, graphs, data visualization, amcharts
Requires at least: 3.5
Tested up to: 7.2.0
Version: 1.4.12
Stable tag: 1.4.12
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Write interactive amCharts charts and maps in code, then add them to your posts and pages using a block, a shortcode or PHP.

== Description ==

WordPress strips JavaScript from post content, which makes adding interactive charts a hassle. This plugin, developed and maintained by amCharts, solves that.

Create a chart or map once in the admin, then insert it anywhere:

* **Block editor:** add the "amCharts: Chart or Map" block and pick a chart.
* **Classic editor:** use the amCharts button in the editor toolbar.
* **Shortcode:** `[amcharts id="my-chart"]`
* **PHP:** `<?php amcharts_insert( 'my-chart' ); ?>`

Prefer building charts visually? Make one in [amCharts Chart Maker](https://live.amcharts.com/), publish it, and paste its link on its own line in any post or page. The plugin embeds it automatically.

Features:

* Ready-made starting templates for 18 chart and map types: XY, pie, map, stock, gauge, Sankey, treemap, word cloud and more
* Edit the HTML and JavaScript of each chart, and preview it before publishing
* Load amCharts libraries from the amCharts CDN or from your own server
* Only loads the libraries needed by the charts on the current page
* Supports amCharts 5, 4 and 3
* Embed charts published with amCharts Chart Maker by pasting their link
* WPML-compatible
* Translated into Spanish, French, Portuguese (Brazil and Portugal) and Lithuanian

= Important disclaimer =

By default, this plugin loads JavaScript libraries from the amCharts CDN, a free service provided by amCharts.

amCharts libraries are free to use, with full functionality, on the condition that a small amCharts logo is shown on each chart. The logo comes from the amCharts library, not from this plugin. Commercial license holders can remove it.

* [Free use license for amCharts 5](https://github.com/amcharts/amcharts5/blob/master/packages/shared/LICENSE)
* [Commercial licenses](https://www.amcharts.com/online-store/licenses-explained/)
* [amCharts privacy policy](https://www.amcharts.com/privacy-policy/)

== Installation ==

1. In your WordPress admin, go to Plugins → Add New and search for "amCharts".
2. Install and activate the plugin.
3. Go to Charts & Maps and pick a chart type (e.g. "+ XY" or "+ Pie") to start from a working template.
4. Insert the chart into a post or page using the block, the shortcode or the classic editor button.

To install manually, upload the plugin files to `/wp-content/plugins/amcharts/`.

== Frequently Asked Questions ==

= Does this plugin work with the free and commercial versions of amCharts? =

Yes. Load the libraries from the amCharts CDN (free version), or host them on your own server (commercial version). Switch in Settings → Charts & Maps.

= Which version of amCharts does the plugin use? =

New installs use amCharts 5. You can switch to amCharts 4 or 3 in the plugin settings. Existing charts are not changed when you switch.

= Can I edit charts visually? =

Not in the plugin itself: there you edit the chart's HTML and JavaScript directly, starting from working code for each chart type.

To build charts visually, use [amCharts Chart Maker](https://live.amcharts.com/). Publish your chart there, then paste its link (e.g. `https://amcharts.page/your-name/your-chart`) on its own line in a post or page, or use the "Chart Maker link (embed)" block. In the classic editor, use the Chart Maker tab in the amCharts popup.

For examples and docs, see the [amCharts 5 documentation](https://docs.amcharts.com/v5/).

= Do I need to include any JavaScript libraries in my theme? =

No. The plugin adds the required libraries to the page footer automatically, and only on pages that contain charts.

= Can I insert a chart from PHP instead of a shortcode? =

Yes:

`<?php amcharts_insert( $chart_id ); ?>`

Or get the chart object:

`<?php $chart = amcharts_get( $chart_id ); ?>`

It has these properties:

* title - the chart title
* post - the chart's WP post object
* resources - a list of resource URLs
* html - the HTML code
* javascript - the JavaScript code

= Can I pass custom parameters to a chart via shortcode? =

Yes. Any parameter prefixed with `data-` is passed to the chart code in the global `AmCharts.wpChartData` object.

For example:

`[amcharts id="pie-1" data-file="data1.csv" data-sort="asc"]`

This adds the following **before** the chart code:

`AmCharts.wpChartData = { "file": "data1.csv", "sort": "asc" }`

You can then use the values in your chart code, e.g. `AmCharts.wpChartData.file`.

= Are there any filters? =

Yes:

* `amcharts_shortcode_data` ( $data - data passed in via `data-*` shortcode parameters, $atts )
* `amcharts_shortcode_resources` ( $resources - text from the Resources box, $atts )
* `amcharts_shortcode_libs` ( $libs - array of resources, $atts )
* `amcharts_shortcode_javascript` ( $javascript - JavaScript part of the chart, $atts )
* `amcharts_shortcode_html` ( $html - HTML part of the chart, $atts )

= Is this plugin WPML-compatible? =

Yes. You can create language-specific versions of charts and maps, and the plugin picks the right one for the current language.

== Screenshots ==

1. Charts and maps rendered on a page.
2. Add a chart with the "amCharts: Chart or Map" block in the block editor.
3. Pick which chart or map the block should show.
4. All your charts and maps, with ready-to-use shortcodes. Start a new one from any of 18 chart types.
5. Edit a chart's resources, HTML and JavaScript.
6. Plugin settings: amCharts version, permissions, and CDN or self-hosted libraries.

== Changelog ==

= 1.4.12 =
* Security: added permission and nonce checks to admin AJAX requests, and limited the library path search.
* Security: chart code (Resources, HTML, JavaScript) can now only be changed by users allowed to post unfiltered HTML. The same applies to chart previews.
* Security: the [amcharts] shortcode only shows published charts.
* Escaped chart titles in the classic editor chart picker.
* Fixed: "Apply default code" now lists all chart types for the selected amCharts version, and every template applies correctly.

= 1.4.11 =
* Embed Chart Maker charts from their new address, https://amcharts.page/. Links on chart.amcharts.com still work.

= 1.4.10 =
* Renamed the plugin from "amCharts: Charts and Maps" to "amCharts: Code-based Charts". Existing charts and sites are not affected.
* Renamed the Chart Maker embed block to "Chart Maker link (embed)".

= 1.4.9 =
* New: embed charts published with amCharts Chart Maker (https://live.amcharts.com/) by pasting their link, or with the "amCharts Chart Maker" block.
* Removed the old Live Editor embed, which no longer works, and its "Live Editor Integration" setting.
* New translations: Spanish, French, Portuguese (Brazil) and Portuguese (Portugal). Updated Lithuanian.
* The block now uses the amCharts logo as its icon.
* Fixed a PHP warning when passing `data-*` shortcode parameters in some cases.
* Updated plugin directory assets and screenshots.

= 1.4.8 =
* Tested up to WP 7.2.0.

= 1.4.7 =
* Tested up to WP 7.1.0.
* Charts and maps can now also be inserted using a native block ("amCharts: Chart or Map") in the block editor, in addition to the legacy block and the classic editor button.

= 1.4.6 =
* Tested up to WP 7.0.0.

= 1.4.5 =
* Fixed a cross-site scripting vulnerability with chart previews. (CVE-2024-8622)
* Tested up to WP 6.6.2.

= 1.4.4 =
* Fixed a PHP warning.
* Tested up to WP 6.6.1.

= 1.4.3 =
* New setting: "User capabilities". Allows setting which capabilities must a user have in order to be able to edit charts.
* Contributor role users are now not allowed to create charts by default. Changeable in Settings.
* Tested up to WP 6.5.2.

= 1.4.2 =
* Tested up to WP 6.5.

= 1.4.1 =
* Minor XSS vulnerability fixed.

= 1.4 =
* Tested up to WP 6.1.
* Added amCharts 5 support.

= 1.3 =
* Chart popup will now open faster since it uses built-in "thickbox" and in-line code rather than `<iframe>`.
* Some PHP warnings have been fixed in debug mode.
* Plugin now uses CodeMirror library bundled with WP if available.

= 1.2.3 =
* CodeMirror dependency is no longer included in all Admin pages, just the ones that are related to amCharts.

= 1.2.2 =
* Fixed error of passing in data via "data-" shortcode parameters when V4 is enabled.

= 1.2.1 =
* Prevent Chart code to be executed multiple times in case some plugin was causing shortcodes to be processed twice.

= 1.2 =
* Added amCharts 4 support with switcher between two amCharts versions

= 1.1.6 =
* Upgraded CodeMirror to a latest version
* Verified WP 4.9.2 compatibility

= 1.1.5 =
* Fixed Gauge Chart example

= 1.1.4 =
* Made some changes so that plugin can be translated more easily
* Added Lithuanian translation

= 1.1.3 =
* Fixed warnings in WP debug mode

= 1.1.2 =
* Local resource list refresh was omitting theme files

= 1.1.1 =
* Fixed minor PHP7 incompatibility

= 1.1 =
* Added WPML support

= 1.0.19 =
* Filters now are applied to various parts of the chart inserted via shortcode

= 1.0.18 =
* Fixed unnecessary loading of resource list from amcharts.com on every request
* Introduced option to use relative resource URLs (available in Settings)
* Remote resources now use "//" protocol prefix so that it inherits either http or https depending on what the website uses

= 1.0.17 =
* Decode values of "data-*" attributes passed in from shortcode

= 1.0.16 =
* Fixed an error passing data that had "=" in it

= 1.0.15 =
* Fixed an error passing data to using "data-*" parameters on newer WPs

= 1.0.14 =
* Added oEmbed support for https-enabled Live Editor URLs

= 1.0.13 =
* Change "%CHART%" meta code to "$CHART$" so that code is valid JavaScript. (old syntax still works)
* Tweaks for better support of settings page markup according to WP 4.4 specs
* Cleaned up default chart templates (will affect only new installs)

= 1.0.12 =
* Added support for WP installs with non-standard directories

= 1.0.11 =
* Fixed a critical error after upgrade

= 1.0.10 =
* Resources tab can now include .css files

= 1.0.9 =
* Added GANTT chart type support

= 1.0.8 =
* Resource list now contains amCharts plugins

= 1.0.7 =
* Added an option to wrap all chart/map code into exception try/catch block
* Added ability to pass in custom parameters via shortcode

= 1.0.6 =
* Fixed a warning that was being displayed if Wordpress debug mode was enabled

= 1.0.5 =
* Fixed a bug that was causing resource list to break on some PHP setups

= 1.0.4 =
* Added an option to use self-hosted (commercial) amCharts libraries with embedded Live Editor charts

= 1.0.3 =
* Chart insert window now shows recent chart first with ability to live-search all available charts
* Chart shortcodes will now be inserted using user-friendly slug instead of id
* Added ability to insert and embed charts created with Live Editor

= 1.0.2 =
* Added a way to preview the chart while editing it
* Added ability to enter a user-friendly slug/ID for the chart to be used in shortcodes
* Fixed potential conflicts of the same libraries included from different locations on the same page

= 1.0.1 =
* Shortcode column was showing for all post types

= 1.0 =
* Initial release
