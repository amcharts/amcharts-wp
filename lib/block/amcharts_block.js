( function ( blocks, element, blockEditor, components, i18n ) {
	'use strict';

	var el = element.createElement;
	var Fragment = element.Fragment;
	var __ = i18n.__;

	var InspectorControls = blockEditor.InspectorControls;
	var useBlockProps = blockEditor.useBlockProps;

	var PanelBody = components.PanelBody;
	var SelectControl = components.SelectControl;
	var Placeholder = components.Placeholder;
	var ExternalLink = components.ExternalLink;

	var CHART_MAKER_URL = 'https://live.amcharts.com/';

	// amCharts logo mark, used as the block icon.
	var icon = el(
		'svg',
		{ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 -16 86 58', width: 24, height: 24 },
		el( 'path', { fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round', d: 'M83.4 25h-31C37 25 39.5 4.4 28.4 4.4S18.9 24.2 4.3 25H1.7' } ),
		el( 'path', { fill: 'none', stroke: '#3CABFF', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round', d: 'M13 25h13.6c3.4 0 6 0 10.3-4.3s5.2-12 8.6-12c3.4 0 4.3 8.6 7.7 8.6M83.4 25H80c-3.4 0-6 0-10.3-4.3s-5.2-12-8.6-12-4.3 8.6-7.7 8.6' } )
	);

	// Build the list of options from the data localized by PHP.
	var data = window.amchartsBlockData || { charts: [] };
	var options = [ { label: __( 'Select a chart or map…', 'amcharts' ), value: '' } ];
	( data.charts || [] ).forEach( function ( chart ) {
		options.push( { label: chart.label, value: chart.value } );
	} );

	// Helper: readable label for the currently selected chart.
	function currentLabel ( value ) {
		for ( var i = 0; i < options.length; i++ ) {
			if ( options[ i ].value === value ) {
				return options[ i ].label;
			}
		}
		return value;
	}

	blocks.registerBlockType( 'amcharts/chart', {
		apiVersion: 2,
		title: __( 'amCharts: Chart or Map', 'amcharts' ),
		description: __( 'Insert a chart or map created with the amCharts plugin.', 'amcharts' ),
		icon: icon,
		category: 'embed',
		keywords: [ __( 'chart', 'amcharts' ), __( 'map', 'amcharts' ), __( 'amcharts', 'amcharts' ), __( 'graph', 'amcharts' ) ],
		attributes: {
			id: {
				type: 'string',
				'default': ''
			}
		},
		supports: {
			html: false
		},

		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps ? useBlockProps() : {};

			var picker = el( SelectControl, {
				label: __( 'Chart or map', 'amcharts' ),
				value: attributes.id,
				options: options,
				onChange: function ( value ) {
					setAttributes( { id: value } );
				}
			} );

			var inspector = el(
				InspectorControls,
				{},
				el( PanelBody, { title: __( 'Chart settings', 'amcharts' ), initialOpen: true }, picker )
			);

			var body;
			if ( ! attributes.id ) {
				// Nothing selected yet - show a picker inline.
				body = el(
					Placeholder,
					{
						icon: icon,
						label: __( 'amCharts: Chart or Map', 'amcharts' ),
						instructions: options.length > 1
							? __( 'Select a chart or map to insert.', 'amcharts' )
							: __( 'No charts or maps found. Create one under "Charts & Maps" first.', 'amcharts' )
					},
					picker,
					el(
						'p',
						{ style: { width: '100%', marginTop: '12px' } },
						__( 'Prefer building charts visually?', 'amcharts' ) + ' ',
						el( ExternalLink, { href: CHART_MAKER_URL }, __( 'Try Chart Maker', 'amcharts' ) )
					)
				);
			} else {
				// A chart is selected - show a compact summary.
				body = el(
					Placeholder,
					{
						icon: icon,
						label: __( 'amCharts: Chart or Map', 'amcharts' ),
						instructions: currentLabel( attributes.id )
					}
				);
			}

			return el( Fragment, {}, inspector, el( 'div', blockProps, body ) );
		},

		// Dynamic block - rendered server-side via the shortcode.
		save: function () {
			return null;
		}
	} );

	// Charts published with amCharts Chart Maker are embedded via oEmbed (the
	// provider is registered in PHP). This variation of the core Embed block
	// gives pasted chart links proper amCharts branding and makes it findable
	// in the inserter.
	if ( blocks.registerBlockVariation ) {
		blocks.registerBlockVariation( 'core/embed', {
			name: 'amcharts-chart-maker',
			title: __( 'Chart Maker link (embed)', 'amcharts' ),
			description: __( 'Embed a chart or map published with amCharts Chart Maker.', 'amcharts' ),
			icon: icon,
			keywords: [ __( 'chart', 'amcharts' ), __( 'map', 'amcharts' ), __( 'amcharts', 'amcharts' ) ],
			patterns: [ /^https:\/\/(amcharts\.page|chart\.amcharts\.com)\/[a-z0-9-]+\/[a-z0-9-]+\/?$/ ],
			attributes: { providerNameSlug: 'amcharts', responsive: true },
			isActive: [ 'providerNameSlug' ]
		} );
	}

} )(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor,
	window.wp.components,
	window.wp.i18n
);
