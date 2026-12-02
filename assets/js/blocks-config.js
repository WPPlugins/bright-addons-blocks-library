/**
 * Bright Addons for Gutenberg Blocks: sidebar settings for every block.
 * Each block lists its panels; each panel lists its controls (type, attribute key, label).
 */
( function ( wp ) {
	'use strict';
	var __ = wp.i18n.__;
	window.bablBlocksConfig = {
		"bright-addons/advanced-heading": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "preTitle",
							"type": "text",
							"label": __( "Pre-title", 'bright-addons-blocks-library' )
						},
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "highlight",
							"type": "text",
							"label": __( "Highlighted text", 'bright-addons-blocks-library' )
						},
						{
							"key": "afterTitle",
							"type": "text",
							"label": __( "Text after the highlight", 'bright-addons-blocks-library' )
						},
						{
							"key": "subtitle",
							"type": "textarea",
							"label": __( "Subtitle", 'bright-addons-blocks-library' )
						},
						{
							"key": "tag",
							"type": "select",
							"label": __( "HTML tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "titleSize",
							"type": "range",
							"label": __( "Title size (px)", 'bright-addons-blocks-library' ),
							"min": 20,
							"max": 96
						},
						{
							"key": "highlightStyle",
							"type": "select",
							"label": __( "Highlight style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "gradient",
									"label": __( "Gradient text", 'bright-addons-blocks-library' )
								},
								{
									"value": "solid",
									"label": __( "Accent color", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								},
								{
									"value": "marker",
									"label": __( "Marker", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "separator",
							"type": "toggle",
							"label": __( "Show separator", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent2",
							"type": "color",
							"label": __( "Accent 2 (gradient end)", 'bright-addons-blocks-library' )
						},
						{
							"key": "preColor",
							"type": "color",
							"label": __( "Pre-title", 'bright-addons-blocks-library' )
						},
						{
							"key": "subColor",
							"type": "color",
							"label": __( "Subtitle", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/info-box": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "icon",
							"type": "icon",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "text",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "linkText",
							"type": "text",
							"label": __( "Link text", 'bright-addons-blocks-library' )
						},
						{
							"key": "linkUrl",
							"type": "url",
							"label": __( "Link URL", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open in a new tab", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxLink",
							"type": "toggle",
							"label": __( "Make the whole box clickable", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Tag", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "tagText",
							"type": "text",
							"label": __( "Tag text", 'bright-addons-blocks-library' ),
							"help": __( "For example Free, Pro or New. Leave empty for no tag.", 'bright-addons-blocks-library' )
						},
						{
							"key": "tagStyle",
							"type": "select",
							"label": __( "Tag style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "No tag", 'bright-addons-blocks-library' )
								},
								{
									"value": "free",
									"label": __( "Free (green)", 'bright-addons-blocks-library' )
								},
								{
									"value": "pro",
									"label": __( "Pro (violet)", 'bright-addons-blocks-library' )
								},
								{
									"value": "new",
									"label": __( "New (pink)", 'bright-addons-blocks-library' )
								},
								{
									"value": "hot",
									"label": __( "Hot (amber)", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "tagUrl",
							"type": "url",
							"label": __( "Tag link (optional)", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Icon position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "top",
									"label": __( "Top", 'bright-addons-blocks-library' )
								},
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card style", 'bright-addons-blocks-library' )
						},
						{
							"key": "hoverLift",
							"type": "toggle",
							"label": __( "Lift on hover", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconBg",
							"type": "color",
							"label": __( "Icon background", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Box background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "bodyColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/icon-list": {
			"panels": [
				{
					"title": __( "Items", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "List items", 'bright-addons-blocks-library' ),
							"itemLabel": "text",
							"newItem": {
								"text": "New item",
								"icon": "check",
								"url": "",
								"tagText": "",
								"tagStyle": "none",
								"tagUrl": ""
							},
							"fields": [
								{
									"key": "text",
									"type": "text",
									"label": __( "Text", 'bright-addons-blocks-library' )
								},
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' )
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "Link", 'bright-addons-blocks-library' )
								},
								{
									"key": "tagText",
									"type": "text",
									"label": __( "Tag text", 'bright-addons-blocks-library' )
								},
								{
									"key": "tagStyle",
									"type": "select",
									"label": __( "Tag style", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "none",
											"label": __( "No tag", 'bright-addons-blocks-library' )
										},
										{
											"value": "free",
											"label": __( "Free (green)", 'bright-addons-blocks-library' )
										},
										{
											"value": "pro",
											"label": __( "Pro (violet)", 'bright-addons-blocks-library' )
										},
										{
											"value": "new",
											"label": __( "New (pink)", 'bright-addons-blocks-library' )
										},
										{
											"value": "hot",
											"label": __( "Hot (amber)", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "tagUrl",
									"type": "url",
									"label": __( "Tag link", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "tagPosition",
							"type": "buttons",
							"label": __( "Tag position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "before",
									"label": __( "Before text", 'bright-addons-blocks-library' )
								},
								{
									"value": "after",
									"label": __( "After text", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "stacked",
									"label": __( "Stacked", 'bright-addons-blocks-library' )
								},
								{
									"value": "inline",
									"label": __( "Inline", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "columns",
							"type": "range",
							"label": __( "Columns", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 4,
							"show": {
								"layout": "stacked"
							}
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between items (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 40
						},
						{
							"key": "iconBox",
							"type": "toggle",
							"label": __( "Icon in a soft square", 'bright-addons-blocks-library' )
						},
						{
							"key": "divider",
							"type": "toggle",
							"label": __( "Divider between items", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconBg",
							"type": "color",
							"label": __( "Icon background", 'bright-addons-blocks-library' )
						},
						{
							"key": "bodyColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/dual-button": {
			"panels": [
				{
					"title": __( "Buttons", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "primaryText",
							"type": "text",
							"label": __( "Primary button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "primaryUrl",
							"type": "url",
							"label": __( "Primary button link", 'bright-addons-blocks-library' )
						},
						{
							"key": "secondaryText",
							"type": "text",
							"label": __( "Secondary button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "secondaryUrl",
							"type": "url",
							"label": __( "Secondary button link", 'bright-addons-blocks-library' )
						},
						{
							"key": "connector",
							"type": "text",
							"label": __( "Connector text", 'bright-addons-blocks-library' ),
							"help": __( "Small text between the buttons, for example \"or\". Leave empty for none.", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open links in a new tab", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "size",
							"type": "buttons",
							"label": __( "Size", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "sm",
									"label": __( "Small", 'bright-addons-blocks-library' )
								},
								{
									"value": "md",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "lg",
									"label": __( "Large", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "secondaryStyle",
							"type": "select",
							"label": __( "Secondary style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "outline",
									"label": __( "Outline", 'bright-addons-blocks-library' )
								},
								{
									"value": "soft",
									"label": __( "Soft", 'bright-addons-blocks-library' )
								},
								{
									"value": "link",
									"label": __( "Text link", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 40
						},
						{
							"key": "stackMobile",
							"type": "toggle",
							"label": __( "Stack on phones", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "primaryColor",
							"type": "color",
							"label": __( "Primary background", 'bright-addons-blocks-library' )
						},
						{
							"key": "primaryText2",
							"type": "color",
							"label": __( "Primary text", 'bright-addons-blocks-library' )
						},
						{
							"key": "secondaryColor",
							"type": "color",
							"label": __( "Secondary color", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/team-member": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "image",
							"type": "media",
							"label": __( "Photo", 'bright-addons-blocks-library' )
						},
						{
							"key": "name",
							"type": "text",
							"label": __( "Name", 'bright-addons-blocks-library' )
						},
						{
							"key": "role",
							"type": "text",
							"label": __( "Role", 'bright-addons-blocks-library' )
						},
						{
							"key": "bio",
							"type": "textarea",
							"label": __( "Short bio", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Social links", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "socials",
							"type": "repeater",
							"label": __( "Links", 'bright-addons-blocks-library' ),
							"itemLabel": "network",
							"newItem": {
								"network": "website",
								"url": ""
							},
							"fields": [
								{
									"key": "network",
									"type": "select",
									"label": __( "Network", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "website",
											"label": __( "Website", 'bright-addons-blocks-library' )
										},
										{
											"value": "x",
											"label": __( "X (Twitter)", 'bright-addons-blocks-library' )
										},
										{
											"value": "linkedin",
											"label": __( "LinkedIn", 'bright-addons-blocks-library' )
										},
										{
											"value": "facebook",
											"label": __( "Facebook", 'bright-addons-blocks-library' )
										},
										{
											"value": "instagram",
											"label": __( "Instagram", 'bright-addons-blocks-library' )
										},
										{
											"value": "github",
											"label": __( "GitHub", 'bright-addons-blocks-library' )
										},
										{
											"value": "youtube",
											"label": __( "YouTube", 'bright-addons-blocks-library' )
										},
										{
											"value": "dribbble",
											"label": __( "Dribbble", 'bright-addons-blocks-library' )
										},
										{
											"value": "email",
											"label": __( "Email", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "URL or email", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "imageShape",
							"type": "select",
							"label": __( "Photo shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "rounded",
									"label": __( "Rounded", 'bright-addons-blocks-library' )
								},
								{
									"value": "circle",
									"label": __( "Circle", 'bright-addons-blocks-library' )
								},
								{
									"value": "square",
									"label": __( "Square", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card style", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "nameColor",
							"type": "color",
							"label": __( "Name", 'bright-addons-blocks-library' )
						},
						{
							"key": "roleColor",
							"type": "color",
							"label": __( "Role", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/counter": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "start",
							"type": "number",
							"label": __( "Start number", 'bright-addons-blocks-library' )
						},
						{
							"key": "end",
							"type": "number",
							"label": __( "End number", 'bright-addons-blocks-library' )
						},
						{
							"key": "prefix",
							"type": "text",
							"label": __( "Prefix", 'bright-addons-blocks-library' )
						},
						{
							"key": "suffix",
							"type": "text",
							"label": __( "Suffix", 'bright-addons-blocks-library' )
						},
						{
							"key": "label",
							"type": "text",
							"label": __( "Label", 'bright-addons-blocks-library' )
						},
						{
							"key": "icon",
							"type": "icon",
							"label": __( "Icon (optional)", 'bright-addons-blocks-library' ),
							"allowEmpty": true
						},
						{
							"key": "duration",
							"type": "range",
							"label": __( "Animation time (ms)", 'bright-addons-blocks-library' ),
							"min": 300,
							"max": 6000,
							"step": 100
						},
						{
							"key": "thousands",
							"type": "toggle",
							"label": __( "Thousands separator", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "numberSize",
							"type": "range",
							"label": __( "Number size (px)", 'bright-addons-blocks-library' ),
							"min": 20,
							"max": 120
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card style", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "numberColor",
							"type": "color",
							"label": __( "Number", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Label", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/progress-bar": {
			"panels": [
				{
					"title": __( "Bars", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Bars", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"label": __( "New skill", 'bright-addons-blocks-library' ),
								"value": 50
							},
							"fields": [
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' )
								},
								{
									"key": "value",
									"type": "range",
									"label": __( "Value (%)", 'bright-addons-blocks-library' ),
									"min": 0,
									"max": 100
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "showPercent",
							"type": "toggle",
							"label": __( "Show percentage", 'bright-addons-blocks-library' )
						},
						{
							"key": "height",
							"type": "range",
							"label": __( "Bar height (px)", 'bright-addons-blocks-library' ),
							"min": 4,
							"max": 40
						},
						{
							"key": "useGradient",
							"type": "toggle",
							"label": __( "Gradient bar", 'bright-addons-blocks-library' )
						},
						{
							"key": "striped",
							"type": "toggle",
							"label": __( "Striped", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "barColor",
							"type": "color",
							"label": __( "Bar", 'bright-addons-blocks-library' )
						},
						{
							"key": "barColor2",
							"type": "color",
							"label": __( "Bar gradient end", 'bright-addons-blocks-library' )
						},
						{
							"key": "trackColor",
							"type": "color",
							"label": __( "Track", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Label", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/faq": {
			"panels": [
				{
					"title": __( "Questions", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Questions", 'bright-addons-blocks-library' ),
							"itemLabel": "question",
							"newItem": {
								"question": "New question?",
								"answer": "The answer."
							},
							"fields": [
								{
									"key": "question",
									"type": "text",
									"label": __( "Question", 'bright-addons-blocks-library' )
								},
								{
									"key": "answer",
									"type": "textarea",
									"label": __( "Answer", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Settings", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "schema",
							"type": "toggle",
							"label": __( "Add FAQ schema (JSON-LD)", 'bright-addons-blocks-library' )
						},
						{
							"key": "openFirst",
							"type": "toggle",
							"label": __( "Open the first question", 'bright-addons-blocks-library' )
						},
						{
							"key": "oneAtATime",
							"type": "toggle",
							"label": __( "Only one open at a time", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconStyle",
							"type": "buttons",
							"label": __( "Icon", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "plus",
									"label": __( "Plus", 'bright-addons-blocks-library' )
								},
								{
									"value": "chevron",
									"label": __( "Chevron", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "variant",
							"type": "buttons",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "cards",
									"label": __( "Cards", 'bright-addons-blocks-library' )
								},
								{
									"value": "lines",
									"label": __( "Lines", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "questionTag",
							"type": "select",
							"label": __( "Question tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "questionColor",
							"type": "color",
							"label": __( "Question", 'bright-addons-blocks-library' )
						},
						{
							"key": "answerColor",
							"type": "color",
							"label": __( "Answer", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "itemBg",
							"type": "color",
							"label": __( "Item background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/tabs": {
			"panels": [
				{
					"title": __( "Tabs", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "tabs",
							"type": "repeater",
							"label": __( "Tabs", 'bright-addons-blocks-library' ),
							"itemLabel": "title",
							"newItem": {
								"title": __( "New tab", 'bright-addons-blocks-library' ),
								"icon": "",
								"content": "<p>Tab content.</p>"
							},
							"fields": [
								{
									"key": "title",
									"type": "text",
									"label": __( "Title", 'bright-addons-blocks-library' )
								},
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' ),
									"allowEmpty": true
								},
								{
									"key": "content",
									"type": "wysiwyg",
									"label": __( "Content", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "horizontal",
									"label": __( "Horizontal", 'bright-addons-blocks-library' )
								},
								{
									"value": "vertical",
									"label": __( "Vertical", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "variant",
							"type": "buttons",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "pills",
									"label": __( "Pills", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								},
								{
									"value": "boxed",
									"label": __( "Boxed", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Tab alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"layout": "horizontal"
							}
						},
						{
							"key": "iconPosition",
							"type": "buttons",
							"label": __( "Icon position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "top",
									"label": __( "Top", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "iconSize",
							"type": "range",
							"label": __( "Icon size (px)", 'bright-addons-blocks-library' ),
							"min": 12,
							"max": 40
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "activeBg",
							"type": "color",
							"label": __( "Active tab", 'bright-addons-blocks-library' )
						},
						{
							"key": "activeText",
							"type": "color",
							"label": __( "Active tab text", 'bright-addons-blocks-library' )
						},
						{
							"key": "panelBg",
							"type": "color",
							"label": __( "Panel background", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/flip-box": {
			"panels": [
				{
					"title": __( "Front", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "frontIcon",
							"type": "icon",
							"label": __( "Icon", 'bright-addons-blocks-library' ),
							"allowEmpty": true
						},
						{
							"key": "frontTitle",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "frontText",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Back", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "backTitle",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "backText",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonUrl",
							"type": "url",
							"label": __( "Button link", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "direction",
							"type": "buttons",
							"label": __( "Flip direction", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "up",
									"label": __( "Up", 'bright-addons-blocks-library' )
								},
								{
									"value": "down",
									"label": __( "Down", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "height",
							"type": "range",
							"label": __( "Height (px)", 'bright-addons-blocks-library' ),
							"min": 180,
							"max": 600
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "frontBg",
							"type": "color",
							"label": __( "Front background", 'bright-addons-blocks-library' )
						},
						{
							"key": "frontText2",
							"type": "color",
							"label": __( "Front text", 'bright-addons-blocks-library' )
						},
						{
							"key": "backBg",
							"type": "color",
							"label": __( "Back background", 'bright-addons-blocks-library' )
						},
						{
							"key": "backText2",
							"type": "color",
							"label": __( "Back text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/card": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "image",
							"type": "media",
							"label": __( "Image", 'bright-addons-blocks-library' )
						},
						{
							"key": "badge",
							"type": "text",
							"label": __( "Badge", 'bright-addons-blocks-library' )
						},
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "text",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonUrl",
							"type": "url",
							"label": __( "Button link", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open in a new tab", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "vertical",
									"label": __( "Image on top", 'bright-addons-blocks-library' )
								},
								{
									"value": "horizontal",
									"label": __( "Image left", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "ratio",
							"type": "select",
							"label": __( "Image ratio", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "16/10",
									"label": __( "16:10", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "1/1",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/4",
									"label": __( "Portrait", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "badgeBg",
							"type": "color",
							"label": __( "Badge", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/alert": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "type",
							"type": "buttons",
							"label": __( "Type", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "info",
									"label": __( "Info", 'bright-addons-blocks-library' )
								},
								{
									"value": "success",
									"label": __( "Success", 'bright-addons-blocks-library' )
								},
								{
									"value": "warning",
									"label": __( "Warning", 'bright-addons-blocks-library' )
								},
								{
									"value": "error",
									"label": __( "Error", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "text",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "showIcon",
							"type": "toggle",
							"label": __( "Show icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "dismissible",
							"type": "toggle",
							"label": __( "Can be closed", 'bright-addons-blocks-library' )
						},
						{
							"key": "variant",
							"type": "buttons",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "soft",
									"label": __( "Soft", 'bright-addons-blocks-library' )
								},
								{
									"value": "outline",
									"label": __( "Outline", 'bright-addons-blocks-library' )
								},
								{
									"value": "solid",
									"label": __( "Solid", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/star-rating": {
			"panels": [
				{
					"title": __( "Rating", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "rating",
							"type": "range",
							"label": __( "Rating", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 10,
							"step": 0.5
						},
						{
							"key": "max",
							"type": "range",
							"label": __( "Number of stars", 'bright-addons-blocks-library' ),
							"min": 3,
							"max": 10
						},
						{
							"key": "label",
							"type": "text",
							"label": __( "Label", 'bright-addons-blocks-library' )
						},
						{
							"key": "showNumber",
							"type": "toggle",
							"label": __( "Show the score", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "size",
							"type": "range",
							"label": __( "Star size (px)", 'bright-addons-blocks-library' ),
							"min": 12,
							"max": 64
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "starColor",
							"type": "color",
							"label": __( "Stars", 'bright-addons-blocks-library' )
						},
						{
							"key": "emptyColor",
							"type": "color",
							"label": __( "Empty stars", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Label", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/testimonial-carousel": {
			"panels": [
				{
					"title": __( "Reviews", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Reviews", 'bright-addons-blocks-library' ),
							"itemLabel": "name",
							"newItem": {
								"quote": "A great review.",
								"name": "Name",
								"role": "Role",
								"image": {},
								"rating": 5
							},
							"fields": [
								{
									"key": "quote",
									"type": "textarea",
									"label": __( "Review", 'bright-addons-blocks-library' )
								},
								{
									"key": "name",
									"type": "text",
									"label": __( "Name", 'bright-addons-blocks-library' )
								},
								{
									"key": "role",
									"type": "text",
									"label": __( "Role or company", 'bright-addons-blocks-library' )
								},
								{
									"key": "image",
									"type": "media",
									"label": __( "Photo", 'bright-addons-blocks-library' )
								},
								{
									"key": "rating",
									"type": "range",
									"label": __( "Stars", 'bright-addons-blocks-library' ),
									"min": 0,
									"max": 5
								}
							]
						}
					]
				},
				{
					"title": __( "Carousel", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "perView",
							"type": "range",
							"label": __( "Cards per view (desktop)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 3
						},
						{
							"key": "autoplay",
							"type": "toggle",
							"label": __( "Autoplay", 'bright-addons-blocks-library' )
						},
						{
							"key": "interval",
							"type": "range",
							"label": __( "Autoplay delay (ms)", 'bright-addons-blocks-library' ),
							"min": 2000,
							"max": 10000,
							"step": 500,
							"show": {
								"autoplay": true
							}
						},
						{
							"key": "showArrows",
							"type": "toggle",
							"label": __( "Arrows", 'bright-addons-blocks-library' )
						},
						{
							"key": "showDots",
							"type": "toggle",
							"label": __( "Dots", 'bright-addons-blocks-library' )
						},
						{
							"key": "showRating",
							"type": "toggle",
							"label": __( "Stars", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Long reviews", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "wordLimit",
							"type": "number",
							"label": __( "Show the first … words", 'bright-addons-blocks-library' ),
							"help": __( "For example 150 or 200. Longer reviews get a \"See more\" link that opens the full text, and \"See less\" at the end. 0 shows every review in full. All cards keep the same height.", 'bright-addons-blocks-library' )
						},
						{
							"key": "moreText",
							"type": "text",
							"label": __( "\"See more\" text", 'bright-addons-blocks-library' )
						},
						{
							"key": "lessText",
							"type": "text",
							"label": __( "\"See less\" text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "quoteColor",
							"type": "color",
							"label": __( "Review text", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/countdown": {
			"panels": [
				{
					"title": __( "Timer", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "date",
							"type": "datetime",
							"label": __( "End date and time", 'bright-addons-blocks-library' ),
							"help": __( "Uses your site time zone (Settings › General). Leave empty to count down 7 days from now.", 'bright-addons-blocks-library' )
						},
						{
							"key": "expiredText",
							"type": "text",
							"label": __( "Text when finished", 'bright-addons-blocks-library' )
						},
						{
							"key": "showDays",
							"type": "toggle",
							"label": __( "Days", 'bright-addons-blocks-library' )
						},
						{
							"key": "showHours",
							"type": "toggle",
							"label": __( "Hours", 'bright-addons-blocks-library' )
						},
						{
							"key": "showMinutes",
							"type": "toggle",
							"label": __( "Minutes", 'bright-addons-blocks-library' )
						},
						{
							"key": "showSeconds",
							"type": "toggle",
							"label": __( "Seconds", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Labels", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "labelDays",
							"type": "text",
							"label": __( "Days", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelHours",
							"type": "text",
							"label": __( "Hours", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelMinutes",
							"type": "text",
							"label": __( "Minutes", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelSeconds",
							"type": "text",
							"label": __( "Seconds", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "variant",
							"type": "buttons",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "boxed",
									"label": __( "Boxed", 'bright-addons-blocks-library' )
								},
								{
									"value": "plain",
									"label": __( "Plain", 'bright-addons-blocks-library' )
								},
								{
									"value": "dark",
									"label": __( "Dark", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Box background", 'bright-addons-blocks-library' )
						},
						{
							"key": "numberColor",
							"type": "color",
							"label": __( "Numbers", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Labels", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/pricing-table": {
			"panels": [
				{
					"title": __( "Plan", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "title",
							"type": "text",
							"label": __( "Plan name", 'bright-addons-blocks-library' )
						},
						{
							"key": "description",
							"type": "textarea",
							"label": __( "Description", 'bright-addons-blocks-library' )
						},
						{
							"key": "currency",
							"type": "text",
							"label": __( "Currency", 'bright-addons-blocks-library' )
						},
						{
							"key": "price",
							"type": "text",
							"label": __( "Price", 'bright-addons-blocks-library' )
						},
						{
							"key": "period",
							"type": "text",
							"label": __( "Period", 'bright-addons-blocks-library' )
						},
						{
							"key": "originalPrice",
							"type": "text",
							"label": __( "Old price (optional)", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonUrl",
							"type": "url",
							"label": __( "Button link", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Features", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "features",
							"type": "repeater",
							"label": __( "Features", 'bright-addons-blocks-library' ),
							"itemLabel": "text",
							"newItem": {
								"text": "New feature",
								"included": true
							},
							"fields": [
								{
									"key": "text",
									"type": "text",
									"label": __( "Feature", 'bright-addons-blocks-library' )
								},
								{
									"key": "included",
									"type": "toggle",
									"label": __( "Included", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Highlight", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "featured",
							"type": "toggle",
							"label": __( "Featured plan", 'bright-addons-blocks-library' )
						},
						{
							"key": "badge",
							"type": "text",
							"label": __( "Badge text", 'bright-addons-blocks-library' ),
							"show": {
								"featured": true
							}
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/call-to-action": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "eyebrow",
							"type": "text",
							"label": __( "Eyebrow", 'bright-addons-blocks-library' )
						},
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "text",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonUrl",
							"type": "url",
							"label": __( "Button link", 'bright-addons-blocks-library' )
						},
						{
							"key": "secondaryText",
							"type": "text",
							"label": __( "Second link text", 'bright-addons-blocks-library' )
						},
						{
							"key": "secondaryUrl",
							"type": "url",
							"label": __( "Second link", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "stacked",
									"label": __( "Stacked", 'bright-addons-blocks-library' )
								},
								{
									"value": "inline",
									"label": __( "Text left, buttons right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "background",
							"type": "buttons",
							"label": __( "Background", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "gradient",
									"label": __( "Gradient", 'bright-addons-blocks-library' )
								},
								{
									"value": "dark",
									"label": __( "Dark", 'bright-addons-blocks-library' )
								},
								{
									"value": "light",
									"label": __( "Light", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"layout": "stacked"
							}
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bgColor",
							"type": "color",
							"label": __( "Background", 'bright-addons-blocks-library' )
						},
						{
							"key": "bgColor2",
							"type": "color",
							"label": __( "Gradient end", 'bright-addons-blocks-library' )
						},
						{
							"key": "bodyColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/pros-cons": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "prosTitle",
							"type": "text",
							"label": __( "Pros title", 'bright-addons-blocks-library' )
						},
						{
							"key": "pros",
							"type": "textarea",
							"label": __( "Pros", 'bright-addons-blocks-library' ),
							"help": __( "One point per line.", 'bright-addons-blocks-library' )
						},
						{
							"key": "consTitle",
							"type": "text",
							"label": __( "Cons title", 'bright-addons-blocks-library' )
						},
						{
							"key": "cons",
							"type": "textarea",
							"label": __( "Cons", 'bright-addons-blocks-library' ),
							"help": __( "One point per line.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "side",
									"label": __( "Side by side", 'bright-addons-blocks-library' )
								},
								{
									"value": "stacked",
									"label": __( "Stacked", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "prosColor",
							"type": "color",
							"label": __( "Pros accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "consColor",
							"type": "color",
							"label": __( "Cons accent", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/review-score": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "verdict",
							"type": "text",
							"label": __( "Verdict word", 'bright-addons-blocks-library' )
						},
						{
							"key": "summary",
							"type": "textarea",
							"label": __( "Summary", 'bright-addons-blocks-library' )
						},
						{
							"key": "maxScore",
							"type": "buttons",
							"label": __( "Score out of", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": 5,
									"label": __( "5", 'bright-addons-blocks-library' )
								},
								{
									"value": 10,
									"label": __( "10", 'bright-addons-blocks-library' )
								},
								{
									"value": 100,
									"label": __( "100", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "criteria",
							"type": "repeater",
							"label": __( "Criteria", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"label": __( "New criterion", 'bright-addons-blocks-library' ),
								"score": 8
							},
							"fields": [
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' )
								},
								{
									"key": "score",
									"type": "number",
									"label": __( "Score", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/coupon-code": {
			"panels": [
				{
					"title": __( "Coupon", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "text",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "code",
							"type": "text",
							"label": __( "Code", 'bright-addons-blocks-library' )
						},
						{
							"key": "expires",
							"type": "text",
							"label": __( "Expiry note (optional)", 'bright-addons-blocks-library' ),
							"help": __( "For example \"Ends 31 December\".", 'bright-addons-blocks-library' )
						},
						{
							"key": "copyText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "copiedText",
							"type": "text",
							"label": __( "Text after copying", 'bright-addons-blocks-library' )
						},
						{
							"key": "linkText",
							"type": "text",
							"label": __( "Store link text (optional)", 'bright-addons-blocks-library' )
						},
						{
							"key": "linkUrl",
							"type": "url",
							"label": __( "Store link", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/image-comparison": {
			"panels": [
				{
					"title": __( "Images", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "before",
							"type": "media",
							"label": __( "Before image", 'bright-addons-blocks-library' )
						},
						{
							"key": "after",
							"type": "media",
							"label": __( "After image", 'bright-addons-blocks-library' )
						},
						{
							"key": "beforeLabel",
							"type": "text",
							"label": __( "Before label", 'bright-addons-blocks-library' )
						},
						{
							"key": "afterLabel",
							"type": "text",
							"label": __( "After label", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Settings", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "start",
							"type": "range",
							"label": __( "Start position (%)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 100
						},
						{
							"key": "showLabels",
							"type": "toggle",
							"label": __( "Show labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "ratio",
							"type": "select",
							"label": __( "Shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "16/9",
									"label": __( "16:9", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "1/1",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "auto",
									"label": __( "Image height", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "handleColor",
							"type": "color",
							"label": __( "Handle", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/logo-carousel": {
			"panels": [
				{
					"title": __( "Logos", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "logos",
							"type": "repeater",
							"label": __( "Logos", 'bright-addons-blocks-library' ),
							"itemLabel": "name",
							"newItem": {
								"image": {},
								"name": "Brand",
								"url": ""
							},
							"fields": [
								{
									"key": "image",
									"type": "media",
									"label": __( "Logo", 'bright-addons-blocks-library' )
								},
								{
									"key": "name",
									"type": "text",
									"label": __( "Name (alt text, shown when no image)", 'bright-addons-blocks-library' )
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "Link (optional)", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Motion", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "speed",
							"type": "range",
							"label": __( "Loop time (seconds)", 'bright-addons-blocks-library' ),
							"min": 8,
							"max": 90
						},
						{
							"key": "reverse",
							"type": "toggle",
							"label": __( "Move right", 'bright-addons-blocks-library' )
						},
						{
							"key": "pauseOnHover",
							"type": "toggle",
							"label": __( "Pause on hover", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Look", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "logoHeight",
							"type": "range",
							"label": __( "Logo height (px)", 'bright-addons-blocks-library' ),
							"min": 16,
							"max": 120
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between logos (px)", 'bright-addons-blocks-library' ),
							"min": 16,
							"max": 160
						},
						{
							"key": "grayscale",
							"type": "toggle",
							"label": __( "Grey until hover", 'bright-addons-blocks-library' )
						},
						{
							"key": "fadeEdges",
							"type": "toggle",
							"label": __( "Fade the edges", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/stat-card": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "label",
							"type": "text",
							"label": __( "Label", 'bright-addons-blocks-library' )
						},
						{
							"key": "value",
							"type": "text",
							"label": __( "Value", 'bright-addons-blocks-library' )
						},
						{
							"key": "change",
							"type": "text",
							"label": __( "Change", 'bright-addons-blocks-library' )
						},
						{
							"key": "trend",
							"type": "buttons",
							"label": __( "Trend", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "up",
									"label": __( "Up", 'bright-addons-blocks-library' )
								},
								{
									"value": "down",
									"label": __( "Down", 'bright-addons-blocks-library' )
								},
								{
									"value": "flat",
									"label": __( "Flat", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "period",
							"type": "text",
							"label": __( "Period text", 'bright-addons-blocks-library' )
						},
						{
							"key": "icon",
							"type": "icon",
							"label": __( "Icon", 'bright-addons-blocks-library' ),
							"allowEmpty": true
						},
						{
							"key": "sparkline",
							"type": "text",
							"label": __( "Chart values", 'bright-addons-blocks-library' ),
							"help": __( "Numbers separated by commas. Leave empty to hide the chart.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/feature-list": {
			"panels": [
				{
					"title": __( "Features", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Features", 'bright-addons-blocks-library' ),
							"itemLabel": "title",
							"newItem": {
								"icon": "check",
								"title": __( "New feature", 'bright-addons-blocks-library' ),
								"text": "Describe it here."
							},
							"fields": [
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' )
								},
								{
									"key": "title",
									"type": "text",
									"label": __( "Title", 'bright-addons-blocks-library' )
								},
								{
									"key": "text",
									"type": "textarea",
									"label": __( "Text", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "connector",
							"type": "toggle",
							"label": __( "Connector line", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconShape",
							"type": "buttons",
							"label": __( "Icon shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "circle",
									"label": __( "Circle", 'bright-addons-blocks-library' )
								},
								{
									"value": "square",
									"label": __( "Square", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "iconSize",
							"type": "range",
							"label": __( "Icon size (px)", 'bright-addons-blocks-library' ),
							"min": 32,
							"max": 80
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconBg",
							"type": "color",
							"label": __( "Icon background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "bodyColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/post-grid": {
			"panels": [
				{
					"title": __( "Query", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "postType",
							"type": "source",
							"label": __( "Post type", 'bright-addons-blocks-library' ),
							"source": "postTypes",
							"placeholder": __( "Posts", 'bright-addons-blocks-library' ),
							"help": __( "Posts, pages or any custom post type (products, projects, events…).", 'bright-addons-blocks-library' )
						},
						{
							"key": "terms",
							"type": "multicheck",
							"label": __( "Only from these categories, tags or terms", 'bright-addons-blocks-library' ),
							"source": "postTerms",
							"help": __( "Leave empty for all. Terms of other post types are ignored.", 'bright-addons-blocks-library' )
						},
						{
							"key": "count",
							"type": "range",
							"label": __( "Number of posts", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 24
						},
						{
							"key": "orderBy",
							"type": "select",
							"label": __( "Order", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "date",
									"label": __( "Newest first", 'bright-addons-blocks-library' )
								},
								{
									"value": "modified",
									"label": __( "Recently updated", 'bright-addons-blocks-library' )
								},
								{
									"value": "title",
									"label": __( "Title A–Z", 'bright-addons-blocks-library' )
								},
								{
									"value": "menu_order",
									"label": __( "Page order", 'bright-addons-blocks-library' )
								},
								{
									"value": "comment_count",
									"label": __( "Most comments", 'bright-addons-blocks-library' )
								},
								{
									"value": "rand",
									"label": __( "Random", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "offset",
							"type": "range",
							"label": __( "Skip posts", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 20
						},
						{
							"key": "excludeCurrent",
							"type": "toggle",
							"label": __( "Leave out the post being viewed", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "select",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "card",
									"label": __( "Card", 'bright-addons-blocks-library' )
								},
								{
									"value": "overlay",
									"label": __( "Overlay (text on the image)", 'bright-addons-blocks-library' )
								},
								{
									"value": "side",
									"label": __( "Side image (list)", 'bright-addons-blocks-library' )
								},
								{
									"value": "minimal",
									"label": __( "Minimal (no image)", 'bright-addons-blocks-library' )
								},
								{
									"value": "featured",
									"label": __( "Featured (first post large)", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "columns",
							"type": "range",
							"label": __( "Columns", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 4
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Gap (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						},
						{
							"key": "showImage",
							"type": "toggle",
							"label": __( "Featured image", 'bright-addons-blocks-library' )
						},
						{
							"key": "ratio",
							"type": "select",
							"label": __( "Image ratio", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "16/10",
									"label": __( "16:10", 'bright-addons-blocks-library' )
								},
								{
									"value": "16/9",
									"label": __( "16:9", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "1/1",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/4",
									"label": __( "Portrait 3:4", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"showImage": true
							}
						},
						{
							"key": "showCategory",
							"type": "toggle",
							"label": __( "Category or term label", 'bright-addons-blocks-library' )
						},
						{
							"key": "showMeta",
							"type": "toggle",
							"label": __( "Date and reading time", 'bright-addons-blocks-library' )
						},
						{
							"key": "showAuthor",
							"type": "toggle",
							"label": __( "Author", 'bright-addons-blocks-library' ),
							"show": {
								"showMeta": true
							}
						},
						{
							"key": "showExcerpt",
							"type": "toggle",
							"label": __( "Excerpt", 'bright-addons-blocks-library' )
						},
						{
							"key": "excerptLength",
							"type": "range",
							"label": __( "Excerpt length (words)", 'bright-addons-blocks-library' ),
							"min": 5,
							"max": 60,
							"show": {
								"showExcerpt": true
							}
						},
						{
							"key": "showReadMore",
							"type": "toggle",
							"label": __( "Read more link", 'bright-addons-blocks-library' )
						},
						{
							"key": "readMoreText",
							"type": "text",
							"label": __( "Read more text", 'bright-addons-blocks-library' ),
							"show": {
								"showReadMore": true
							}
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/advanced-divider": {
			"panels": [
				{
					"title": __( "Divider", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "lineStyle",
							"type": "select",
							"label": __( "Line style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "solid",
									"label": __( "Solid", 'bright-addons-blocks-library' )
								},
								{
									"value": "dashed",
									"label": __( "Dashed", 'bright-addons-blocks-library' )
								},
								{
									"value": "dotted",
									"label": __( "Dotted", 'bright-addons-blocks-library' )
								},
								{
									"value": "double",
									"label": __( "Double", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "gradient",
									"label": __( "Gradient", 'bright-addons-blocks-library' )
								},
								{
									"value": "zigzag",
									"label": __( "Zigzag", 'bright-addons-blocks-library' )
								},
								{
									"value": "wave",
									"label": __( "Wave", 'bright-addons-blocks-library' )
								},
								{
									"value": "slashes",
									"label": __( "Slashes", 'bright-addons-blocks-library' )
								},
								{
									"value": "dots",
									"label": __( "Dots", 'bright-addons-blocks-library' )
								},
								{
									"value": "chevrons",
									"label": __( "Chevrons", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentType",
							"type": "select",
							"label": __( "Middle content", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "text",
									"label": __( "Text", 'bright-addons-blocks-library' )
								},
								{
									"value": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' )
								},
								{
									"value": "icon_text",
									"label": __( "Icon and text", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "text",
							"type": "text",
							"label": __( "Text", 'bright-addons-blocks-library' ),
							"show": {
								"contentType": [
									"text",
									"icon_text"
								]
							}
						},
						{
							"key": "textTag",
							"type": "select",
							"label": __( "Text tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "span",
									"label": __( "span", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"contentType": [
									"text",
									"icon_text"
								]
							}
						},
						{
							"key": "icon",
							"type": "icon",
							"label": __( "Icon", 'bright-addons-blocks-library' ),
							"show": {
								"contentType": [
									"icon",
									"icon_text"
								]
							}
						},
						{
							"key": "contentPosition",
							"type": "buttons",
							"label": __( "Content position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"contentType": [
									"text",
									"icon",
									"icon_text"
								]
							}
						},
						{
							"key": "offset",
							"type": "range",
							"label": __( "Line before content (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 300,
							"help": __( "Length of the short line when the content sits on the left or right.", 'bright-addons-blocks-library' ),
							"show": {
								"contentPosition": [
									"left",
									"right"
								]
							}
						},
						{
							"key": "grow",
							"type": "toggle",
							"label": __( "Draw lines when visible", 'bright-addons-blocks-library' ),
							"help": __( "The lines grow out from the middle the first time the divider scrolls into view.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "width",
							"type": "range",
							"label": __( "Width (%)", 'bright-addons-blocks-library' ),
							"min": 5,
							"max": 100
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "weight",
							"type": "range",
							"label": __( "Line weight (px)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 20,
							"show": {
								"lineStyle": [
									"solid",
									"dashed",
									"dotted",
									"double",
									"fade",
									"gradient"
								]
							}
						},
						{
							"key": "patternHeight",
							"type": "range",
							"label": __( "Pattern height (px)", 'bright-addons-blocks-library' ),
							"min": 4,
							"max": 40,
							"show": {
								"lineStyle": [
									"zigzag",
									"wave",
									"slashes",
									"dots",
									"chevrons"
								]
							}
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space around content (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 80
						},
						{
							"key": "spacing",
							"type": "range",
							"label": __( "Space above and below (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 120
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "lineColor",
							"type": "color",
							"label": __( "Line", 'bright-addons-blocks-library' )
						},
						{
							"key": "lineColor2",
							"type": "color",
							"label": __( "Second color (gradient)", 'bright-addons-blocks-library' )
						},
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/ajax-search": {
			"panels": [
				{
					"title": __( "Search box", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "placeholder",
							"type": "text",
							"label": __( "Placeholder", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonType",
							"type": "buttons",
							"label": __( "Button", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' )
								},
								{
									"value": "text",
									"label": __( "Text", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "buttonText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' ),
							"show": {
								"buttonType": "text"
							}
						}
					]
				},
				{
					"title": __( "Search in", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "postTypes",
							"type": "multicheck",
							"label": __( "Content types", 'bright-addons-blocks-library' ),
							"source": "postTypes",
							"help": __( "Only published, public content without a password is ever shown.", 'bright-addons-blocks-library' )
						},
						{
							"key": "taxonomies",
							"type": "multicheck",
							"label": __( "Also match categories and tags", 'bright-addons-blocks-library' ),
							"source": "taxonomies",
							"help": __( "Optional. Shows matching categories, tags or product categories too.", 'bright-addons-blocks-library' )
						},
						{
							"key": "count",
							"type": "range",
							"label": __( "Results per group", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 10
						},
						{
							"key": "minChars",
							"type": "range",
							"label": __( "Start after (characters)", 'bright-addons-blocks-library' ),
							"min": 2,
							"max": 5
						},
						{
							"key": "showThumbs",
							"type": "toggle",
							"label": __( "Show images", 'bright-addons-blocks-library' )
						},
						{
							"key": "viewAll",
							"type": "toggle",
							"label": __( "Show a \"view all results\" link", 'bright-addons-blocks-library' )
						},
						{
							"key": "viewAllText",
							"type": "text",
							"label": __( "View all text", 'bright-addons-blocks-library' ),
							"show": {
								"viewAll": true
							}
						},
						{
							"key": "noResults",
							"type": "text",
							"label": __( "No results text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "height",
							"type": "range",
							"label": __( "Height (px)", 'bright-addons-blocks-library' ),
							"min": 36,
							"max": 72
						},
						{
							"key": "maxWidth",
							"type": "range",
							"label": __( "Max width (px, 0 = full width)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 1200,
							"step": 10
						},
						{
							"key": "shape",
							"type": "buttons",
							"label": __( "Shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "rounded",
									"label": __( "Rounded", 'bright-addons-blocks-library' )
								},
								{
									"value": "pill",
									"label": __( "Pill", 'bright-addons-blocks-library' )
								},
								{
									"value": "square",
									"label": __( "Square", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldBg",
							"type": "color",
							"label": __( "Field background", 'bright-addons-blocks-library' )
						},
						{
							"key": "bodyColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "resultsBg",
							"type": "color",
							"label": __( "Results background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/blockquote": {
			"panels": [
				{
					"title": __( "Quote", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "variant",
							"type": "select",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "border",
									"label": __( "Side border", 'bright-addons-blocks-library' )
								},
								{
									"value": "mark",
									"label": __( "Big quote mark", 'bright-addons-blocks-library' )
								},
								{
									"value": "card",
									"label": __( "Card", 'bright-addons-blocks-library' )
								},
								{
									"value": "centered",
									"label": __( "Centered", 'bright-addons-blocks-library' )
								},
								{
									"value": "pull",
									"label": __( "Pull quote", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "quote",
							"type": "textarea",
							"label": __( "Quote", 'bright-addons-blocks-library' ),
							"rows": 4
						},
						{
							"key": "dropCap",
							"type": "toggle",
							"label": __( "Drop cap", 'bright-addons-blocks-library' ),
							"help": __( "Makes the first letter large, like in a printed article.", 'bright-addons-blocks-library' )
						},
						{
							"key": "showIcon",
							"type": "toggle",
							"label": __( "Quote icon", 'bright-addons-blocks-library' ),
							"show": {
								"variant": [
									"mark",
									"card",
									"centered"
								]
							}
						},
						{
							"key": "icon",
							"type": "icon",
							"label": __( "Custom icon", 'bright-addons-blocks-library' ),
							"allowEmpty": true,
							"help": __( "Leave empty to use the built-in quote mark.", 'bright-addons-blocks-library' ),
							"show": {
								"variant": [
									"mark",
									"card",
									"centered"
								],
								"showIcon": true
							}
						}
					]
				},
				{
					"title": __( "Author and source", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "author",
							"type": "text",
							"label": __( "Name", 'bright-addons-blocks-library' )
						},
						{
							"key": "role",
							"type": "text",
							"label": __( "Role or source", 'bright-addons-blocks-library' )
						},
						{
							"key": "sourceUrl",
							"type": "url",
							"label": __( "Source link", 'bright-addons-blocks-library' ),
							"help": __( "Links the role or source text, and tells browsers where the quote comes from.", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open in a new tab", 'bright-addons-blocks-library' )
						},
						{
							"key": "photo",
							"type": "media",
							"label": __( "Photo", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent (border, mark, drop cap)", 'bright-addons-blocks-library' )
						},
						{
							"key": "quoteColor",
							"type": "color",
							"label": __( "Quote text", 'bright-addons-blocks-library' )
						},
						{
							"key": "authorColor",
							"type": "color",
							"label": __( "Name", 'bright-addons-blocks-library' )
						},
						{
							"key": "roleColor",
							"type": "color",
							"label": __( "Role", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/cf7-styler": {
			"panels": [
				{
					"title": __( "Form", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "formId",
							"type": "source",
							"label": __( "Form", 'bright-addons-blocks-library' ),
							"source": "cf7Forms",
							"placeholder": __( "— Choose a form —", 'bright-addons-blocks-library' ),
							"empty": __( "No Contact Form 7 forms yet. Create a form in Contact Form 7 first, then choose it here.", 'bright-addons-blocks-library' )
						},
						{
							"key": "hideLabels",
							"type": "toggle",
							"label": __( "Hide field labels", 'bright-addons-blocks-library' ),
							"help": __( "Labels stay readable for screen readers. Add placeholders to your fields so visitors still know what to type.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "fieldStyle",
							"type": "buttons",
							"label": __( "Field style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "outlined",
									"label": __( "Outlined", 'bright-addons-blocks-library' )
								},
								{
									"value": "filled",
									"label": __( "Filled", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 30
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between fields (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						},
						{
							"key": "buttonAlign",
							"type": "buttons",
							"label": __( "Button", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card around the form", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldBg",
							"type": "color",
							"label": __( "Field background", 'bright-addons-blocks-library' )
						},
						{
							"key": "borderColor",
							"type": "color",
							"label": __( "Field border", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Focus and accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Field text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonBg",
							"type": "color",
							"label": __( "Button background", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "color",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "errorColor",
							"type": "color",
							"label": __( "Errors", 'bright-addons-blocks-library' )
						},
						{
							"key": "successColor",
							"type": "color",
							"label": __( "Success message", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/code-block": {
			"panels": [
				{
					"title": __( "Code", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "language",
							"type": "select",
							"label": __( "Language", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "plain",
									"label": __( "Plain text", 'bright-addons-blocks-library' )
								},
								{
									"value": "markup",
									"label": __( "HTML / XML", 'bright-addons-blocks-library' )
								},
								{
									"value": "css",
									"label": __( "CSS", 'bright-addons-blocks-library' )
								},
								{
									"value": "scss",
									"label": __( "SCSS", 'bright-addons-blocks-library' )
								},
								{
									"value": "javascript",
									"label": __( "JavaScript", 'bright-addons-blocks-library' )
								},
								{
									"value": "typescript",
									"label": __( "TypeScript", 'bright-addons-blocks-library' )
								},
								{
									"value": "jsx",
									"label": __( "JSX", 'bright-addons-blocks-library' )
								},
								{
									"value": "tsx",
									"label": __( "TSX", 'bright-addons-blocks-library' )
								},
								{
									"value": "json",
									"label": __( "JSON", 'bright-addons-blocks-library' )
								},
								{
									"value": "php",
									"label": __( "PHP", 'bright-addons-blocks-library' )
								},
								{
									"value": "python",
									"label": __( "Python", 'bright-addons-blocks-library' )
								},
								{
									"value": "bash",
									"label": __( "Bash / Shell", 'bright-addons-blocks-library' )
								},
								{
									"value": "sql",
									"label": __( "SQL", 'bright-addons-blocks-library' )
								},
								{
									"value": "yaml",
									"label": __( "YAML", 'bright-addons-blocks-library' )
								},
								{
									"value": "java",
									"label": __( "Java", 'bright-addons-blocks-library' )
								},
								{
									"value": "c",
									"label": __( "C", 'bright-addons-blocks-library' )
								},
								{
									"value": "cpp",
									"label": __( "C++", 'bright-addons-blocks-library' )
								},
								{
									"value": "csharp",
									"label": __( "C#", 'bright-addons-blocks-library' )
								},
								{
									"value": "go",
									"label": __( "Go", 'bright-addons-blocks-library' )
								},
								{
									"value": "ruby",
									"label": __( "Ruby", 'bright-addons-blocks-library' )
								},
								{
									"value": "rust",
									"label": __( "Rust", 'bright-addons-blocks-library' )
								},
								{
									"value": "diff",
									"label": __( "Diff", 'bright-addons-blocks-library' )
								},
								{
									"value": "ini",
									"label": __( "INI", 'bright-addons-blocks-library' )
								},
								{
									"value": "docker",
									"label": __( "Dockerfile", 'bright-addons-blocks-library' )
								},
								{
									"value": "nginx",
									"label": __( "Nginx", 'bright-addons-blocks-library' )
								},
								{
									"value": "apacheconf",
									"label": __( "Apache (.htaccess)", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "code",
							"type": "code",
							"label": __( "Code", 'bright-addons-blocks-library' ),
							"rows": 12,
							"help": __( "Shown exactly as typed. It is never run.", 'bright-addons-blocks-library' )
						},
						{
							"key": "fileName",
							"type": "text",
							"label": __( "File name (optional)", 'bright-addons-blocks-library' )
						},
						{
							"key": "showLanguage",
							"type": "toggle",
							"label": __( "Show the language", 'bright-addons-blocks-library' )
						},
						{
							"key": "languageLabel",
							"type": "text",
							"label": __( "Language label (optional)", 'bright-addons-blocks-library' ),
							"help": __( "Leave empty to use the language name.", 'bright-addons-blocks-library' ),
							"show": {
								"showLanguage": true
							}
						}
					]
				},
				{
					"title": __( "Lines", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "lineNumbers",
							"type": "toggle",
							"label": __( "Line numbers", 'bright-addons-blocks-library' )
						},
						{
							"key": "startLine",
							"type": "number",
							"label": __( "First line number", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 100000,
							"show": {
								"lineNumbers": true
							}
						},
						{
							"key": "highlightLines",
							"type": "text",
							"label": __( "Highlight lines", 'bright-addons-blocks-library' ),
							"help": __( "Line numbers separated by commas. Ranges like 5-7 work too.", 'bright-addons-blocks-library' )
						},
						{
							"key": "wrap",
							"type": "toggle",
							"label": __( "Wrap long lines", 'bright-addons-blocks-library' ),
							"help": __( "Off: long lines scroll sideways.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Copy button", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "copy",
							"type": "toggle",
							"label": __( "Show the copy button", 'bright-addons-blocks-library' )
						},
						{
							"key": "copyText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' ),
							"show": {
								"copy": true
							}
						},
						{
							"key": "copiedText",
							"type": "text",
							"label": __( "Text after copying", 'bright-addons-blocks-library' ),
							"show": {
								"copy": true
							}
						}
					]
				},
				{
					"title": __( "Look", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "theme",
							"type": "buttons",
							"label": __( "Theme", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "dark",
									"label": __( "Dark", 'bright-addons-blocks-library' )
								},
								{
									"value": "light",
									"label": __( "Light", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "codeSize",
							"type": "range",
							"label": __( "Font size (px)", 'bright-addons-blocks-library' ),
							"min": 11,
							"max": 22
						},
						{
							"key": "maxHeight",
							"type": "range",
							"label": __( "Max height (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 1200,
							"step": 10,
							"help": __( "0 shows all the code. Longer code scrolls inside the box.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Background", 'bright-addons-blocks-library' )
						},
						{
							"key": "codeColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent (highlighted lines, functions)", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/contact-info": {
			"panels": [
				{
					"title": __( "Contact details", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Details", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"type": "phone",
								"label": __( "Call us", 'bright-addons-blocks-library' ),
								"value": "+1 555 0100",
								"linkMode": "auto",
								"url": "",
								"icon": ""
							},
							"fields": [
								{
									"key": "type",
									"type": "select",
									"label": __( "Type", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "address",
											"label": __( "Address", 'bright-addons-blocks-library' )
										},
										{
											"value": "phone",
											"label": __( "Phone", 'bright-addons-blocks-library' )
										},
										{
											"value": "email",
											"label": __( "Email", 'bright-addons-blocks-library' )
										},
										{
											"value": "hours",
											"label": __( "Opening hours", 'bright-addons-blocks-library' )
										},
										{
											"value": "website",
											"label": __( "Website", 'bright-addons-blocks-library' )
										},
										{
											"value": "whatsapp",
											"label": __( "WhatsApp", 'bright-addons-blocks-library' )
										},
										{
											"value": "custom",
											"label": __( "Other", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' )
								},
								{
									"key": "value",
									"type": "textarea",
									"label": __( "Details", 'bright-addons-blocks-library' ),
									"rows": 2
								},
								{
									"key": "linkMode",
									"type": "select",
									"label": __( "Link", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "auto",
											"label": __( "Automatic", 'bright-addons-blocks-library' )
										},
										{
											"value": "custom",
											"label": __( "My own link", 'bright-addons-blocks-library' )
										},
										{
											"value": "none",
											"label": __( "No link", 'bright-addons-blocks-library' )
										}
									],
									"help": __( "Automatic makes phone numbers call, email addresses open the mail app, addresses open a map and websites open the site.", 'bright-addons-blocks-library' )
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "Link address", 'bright-addons-blocks-library' ),
									"show": {
										"linkMode": "custom"
									}
								},
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon (leave empty for the default)", 'bright-addons-blocks-library' ),
									"allowEmpty": true
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "columns",
							"type": "range",
							"label": __( "Columns", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 4
						},
						{
							"key": "iconPosition",
							"type": "buttons",
							"label": __( "Icon position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "top",
									"label": __( "Top", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "labelPosition",
							"type": "select",
							"label": __( "Label", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "above",
									"label": __( "Above the details", 'bright-addons-blocks-library' )
								},
								{
									"value": "inline",
									"label": __( "Before the details", 'bright-addons-blocks-library' )
								},
								{
									"value": "hidden",
									"label": __( "Hidden", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"iconPosition": "top"
							}
						},
						{
							"key": "dividers",
							"type": "toggle",
							"label": __( "Lines between items", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card style", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconBg",
							"type": "color",
							"label": __( "Icon background", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Label", 'bright-addons-blocks-library' )
						},
						{
							"key": "valueColor",
							"type": "color",
							"label": __( "Details", 'bright-addons-blocks-library' )
						},
						{
							"key": "lineColor",
							"type": "color",
							"label": __( "Lines", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/content-switcher": {
			"panels": [
				{
					"title": __( "Contents", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Contents", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"label": __( "New", 'bright-addons-blocks-library' ),
								"badge": "",
								"source": "text",
								"content": "<p>Content.</p>",
								"pattern": ""
							},
							"fields": [
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' )
								},
								{
									"key": "badge",
									"type": "text",
									"label": __( "Badge (optional)", 'bright-addons-blocks-library' ),
									"help": __( "A small tag next to the label, for example \"Save 20%\".", 'bright-addons-blocks-library' )
								},
								{
									"key": "source",
									"type": "buttons",
									"label": __( "Content", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "text",
											"label": __( "Text", 'bright-addons-blocks-library' )
										},
										{
											"value": "pattern",
											"label": __( "Pattern", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "content",
									"type": "wysiwyg",
									"label": __( "Text", 'bright-addons-blocks-library' ),
									"show": {
										"source": "text"
									}
								},
								{
									"key": "pattern",
									"type": "source",
									"label": __( "Synced pattern", 'bright-addons-blocks-library' ),
									"source": "bablPatterns",
									"placeholder": __( "Choose a pattern", 'bright-addons-blocks-library' ),
									"empty": __( "No synced patterns yet. Build the content (for example pricing tables) with blocks, select them and choose \"Create pattern\", with \"Synced\" switched on.", 'bright-addons-blocks-library' ),
									"show": {
										"source": "pattern"
									}
								}
							]
						}
					]
				},
				{
					"title": __( "Switcher", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "variant",
							"type": "select",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "switch",
									"label": __( "Toggle switch (two contents)", 'bright-addons-blocks-library' )
								},
								{
									"value": "pills",
									"label": __( "Pills", 'bright-addons-blocks-library' )
								},
								{
									"value": "buttons",
									"label": __( "Buttons", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline tabs", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "The toggle switch uses the first two contents.", 'bright-addons-blocks-library' )
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Switcher alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "animation",
							"type": "select",
							"label": __( "Change effect", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide",
									"label": __( "Slide up", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space below the switcher (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 80
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "activeBg",
							"type": "color",
							"label": __( "Active / toggle color", 'bright-addons-blocks-library' )
						},
						{
							"key": "activeText",
							"type": "color",
							"label": __( "Active text", 'bright-addons-blocks-library' )
						},
						{
							"key": "trackBg",
							"type": "color",
							"label": __( "Switcher background", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "badgeBg",
							"type": "color",
							"label": __( "Badge", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/copyright": {
			"panels": [
				{
					"title": __( "Text", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "text",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' ),
							"rows": 3,
							"help": __( "Tags: {year} this year, {years} first year to this year, {site} site title, {site_link} site title linked home, {tagline} site tagline.", 'bright-addons-blocks-library' )
						},
						{
							"key": "startYear",
							"type": "number",
							"label": __( "First year", 'bright-addons-blocks-library' ),
							"help": __( "Used by {years}, for example 2019–2026. Leave 0 to show only this year.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Links", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "privacy",
							"type": "toggle",
							"label": __( "Privacy policy link", 'bright-addons-blocks-library' ),
							"help": __( "Adds the page set in Settings, Privacy (when it is published).", 'bright-addons-blocks-library' )
						},
						{
							"key": "links",
							"type": "repeater",
							"label": __( "More links", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"label": __( "Terms", 'bright-addons-blocks-library' ),
								"url": "#",
								"newTab": false
							},
							"fields": [
								{
									"key": "label",
									"type": "text",
									"label": __( "Text", 'bright-addons-blocks-library' )
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "Link", 'bright-addons-blocks-library' )
								},
								{
									"key": "newTab",
									"type": "toggle",
									"label": __( "Open in a new tab", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "separator",
							"type": "text",
							"label": __( "Separator", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "select",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "inline",
									"label": __( "Text and links in one line", 'bright-addons-blocks-library' )
								},
								{
									"value": "stacked",
									"label": __( "Links below the text", 'bright-addons-blocks-library' )
								},
								{
									"value": "split",
									"label": __( "Text left, links right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "linkColor",
							"type": "color",
							"label": __( "Links", 'bright-addons-blocks-library' )
						},
						{
							"key": "linkHover",
							"type": "color",
							"label": __( "Links on hover", 'bright-addons-blocks-library' )
						},
						{
							"key": "sepColor",
							"type": "color",
							"label": __( "Separator", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/event-card": {
			"panels": [
				{
					"title": __( "Events", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "events",
							"type": "repeater",
							"label": __( "Events", 'bright-addons-blocks-library' ),
							"itemLabel": "title",
							"newItem": {
								"title": __( "New event", 'bright-addons-blocks-library' ),
								"start": "",
								"end": "",
								"online": false,
								"location": "",
								"image": {},
								"description": "",
								"badge": "",
								"buttonText": "Register",
								"url": ""
							},
							"fields": [
								{
									"key": "title",
									"type": "text",
									"label": __( "Title", 'bright-addons-blocks-library' )
								},
								{
									"key": "start",
									"type": "datetime",
									"label": __( "Starts", 'bright-addons-blocks-library' )
								},
								{
									"key": "end",
									"type": "datetime",
									"label": __( "Ends (optional)", 'bright-addons-blocks-library' )
								},
								{
									"key": "online",
									"type": "toggle",
									"label": __( "Online event", 'bright-addons-blocks-library' )
								},
								{
									"key": "location",
									"type": "text",
									"label": __( "Place", 'bright-addons-blocks-library' ),
									"help": __( "Venue and address. For online events you can write the platform, for example Zoom.", 'bright-addons-blocks-library' )
								},
								{
									"key": "image",
									"type": "media",
									"label": __( "Image", 'bright-addons-blocks-library' )
								},
								{
									"key": "description",
									"type": "textarea",
									"label": __( "Description", 'bright-addons-blocks-library' ),
									"rows": 3
								},
								{
									"key": "badge",
									"type": "text",
									"label": __( "Badge (optional)", 'bright-addons-blocks-library' ),
									"help": __( "For example \"Free\" or \"Few seats left\".", 'bright-addons-blocks-library' )
								},
								{
									"key": "buttonText",
									"type": "text",
									"label": __( "Button text", 'bright-addons-blocks-library' )
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "Link", 'bright-addons-blocks-library' ),
									"help": __( "Registration or event page. Also the join link of online events in the schema.", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout and order", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "grid",
									"label": __( "Cards", 'bright-addons-blocks-library' )
								},
								{
									"value": "list",
									"label": __( "List", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "columns",
							"type": "range",
							"label": __( "Columns", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 4,
							"show": {
								"layout": "grid"
							}
						},
						{
							"key": "showImage",
							"type": "toggle",
							"label": __( "Show images", 'bright-addons-blocks-library' )
						},
						{
							"key": "showTime",
							"type": "toggle",
							"label": __( "Show time", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "sort",
							"type": "buttons",
							"label": __( "Order", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "date",
									"label": __( "Soonest first", 'bright-addons-blocks-library' )
								},
								{
									"value": "manual",
									"label": __( "As listed", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "hidePast",
							"type": "toggle",
							"label": __( "Hide past events", 'bright-addons-blocks-library' ),
							"help": __( "An event is past once it has ended (or started, when it has no end). The editor still shows them, marked as past.", 'bright-addons-blocks-library' )
						},
						{
							"key": "limit",
							"type": "range",
							"label": __( "Show at most (0 = all)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 24
						},
						{
							"key": "emptyText",
							"type": "text",
							"label": __( "Text when nothing is coming up", 'bright-addons-blocks-library' )
						},
						{
							"key": "schema",
							"type": "toggle",
							"label": __( "Add Event schema (JSON-LD)", 'bright-addons-blocks-library' ),
							"help": __( "Only for real events with a date and a place (or a link for online events).", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/floating-contact": {
			"panels": [
				{
					"title": __( "Buttons", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "note",
							"type": "notice",
							"label": __( "On your site these buttons float in a corner of the screen. In the editor they show in place so you can select the block.", 'bright-addons-blocks-library' )
						},
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Buttons", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"channel": "whatsapp",
								"value": "",
								"link": "",
								"message": "",
								"label": __( "", 'bright-addons-blocks-library' ),
								"icon": "",
								"color": ""
							},
							"fields": [
								{
									"key": "channel",
									"type": "select",
									"label": __( "Channel", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "whatsapp",
											"label": __( "WhatsApp", 'bright-addons-blocks-library' )
										},
										{
											"value": "phone",
											"label": __( "Phone", 'bright-addons-blocks-library' )
										},
										{
											"value": "sms",
											"label": __( "Text message", 'bright-addons-blocks-library' )
										},
										{
											"value": "email",
											"label": __( "Email", 'bright-addons-blocks-library' )
										},
										{
											"value": "messenger",
											"label": __( "Messenger", 'bright-addons-blocks-library' )
										},
										{
											"value": "telegram",
											"label": __( "Telegram", 'bright-addons-blocks-library' )
										},
										{
											"value": "custom",
											"label": __( "Custom link", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "value",
									"type": "text",
									"label": __( "Number, address or username", 'bright-addons-blocks-library' ),
									"show": {
										"channel": [
											"whatsapp",
											"phone",
											"sms",
											"email",
											"messenger",
											"telegram"
										]
									},
									"help": __( "WhatsApp, phone and SMS: full number with country code, for example +15550100. Email: the address. Messenger and Telegram: the username.", 'bright-addons-blocks-library' )
								},
								{
									"key": "link",
									"type": "url",
									"label": __( "Link", 'bright-addons-blocks-library' ),
									"show": {
										"channel": "custom"
									}
								},
								{
									"key": "message",
									"type": "textarea",
									"label": __( "Ready-made message", 'bright-addons-blocks-library' ),
									"rows": 2,
									"show": {
										"channel": [
											"whatsapp",
											"sms",
											"email"
										]
									},
									"help": __( "Optional. Filled in for the visitor, who can still edit it. For email this becomes the subject.", 'bright-addons-blocks-library' )
								},
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' ),
									"help": __( "Shown next to the button. Leave empty to use the channel name.", 'bright-addons-blocks-library' )
								},
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon (optional)", 'bright-addons-blocks-library' ),
									"allowEmpty": true,
									"help": __( "Leave empty for the channel icon.", 'bright-addons-blocks-library' )
								},
								{
									"key": "color",
									"type": "color",
									"label": __( "Button color", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open chat apps in a new tab", 'bright-addons-blocks-library' ),
							"help": __( "For WhatsApp, Messenger, Telegram and custom links.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Display", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "mode",
							"type": "buttons",
							"label": __( "Show", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "toggle",
									"label": __( "One main button", 'bright-addons-blocks-library' )
								},
								{
									"value": "stack",
									"label": __( "All buttons", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "mainIcon",
							"type": "icon",
							"label": __( "Main button icon", 'bright-addons-blocks-library' ),
							"show": {
								"mode": "toggle"
							}
						},
						{
							"key": "mainLabel",
							"type": "text",
							"label": __( "Main button label", 'bright-addons-blocks-library' ),
							"show": {
								"mode": "toggle"
							},
							"help": __( "Read out by screen readers, and shown when labels are always visible.", 'bright-addons-blocks-library' )
						},
						{
							"key": "position",
							"type": "buttons",
							"label": __( "Corner", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Bottom left", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Bottom right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "offsetX",
							"type": "range",
							"label": __( "Distance from the side (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 200
						},
						{
							"key": "offsetY",
							"type": "range",
							"label": __( "Distance from the bottom (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 300
						},
						{
							"key": "labels",
							"type": "buttons",
							"label": __( "Labels", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "hover",
									"label": __( "On hover", 'bright-addons-blocks-library' )
								},
								{
									"value": "always",
									"label": __( "Always", 'bright-addons-blocks-library' )
								},
								{
									"value": "never",
									"label": __( "Hidden", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "size",
							"type": "range",
							"label": __( "Button size (px)", 'bright-addons-blocks-library' ),
							"min": 40,
							"max": 80
						},
						{
							"key": "delay",
							"type": "range",
							"label": __( "Appear after (seconds)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60,
							"help": __( "0 shows the buttons right away.", 'bright-addons-blocks-library' )
						},
						{
							"key": "pulse",
							"type": "toggle",
							"label": __( "Pulse effect", 'bright-addons-blocks-library' ),
							"help": __( "A soft ring that pulses around the first button. Off for visitors who prefer less motion.", 'bright-addons-blocks-library' )
						},
						{
							"key": "zIndex",
							"type": "number",
							"label": __( "Stack order (z-index)", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "mainColor",
							"type": "color",
							"label": __( "Main button", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icons", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Label text", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelBg",
							"type": "color",
							"label": __( "Label background", 'bright-addons-blocks-library' )
						}
					]
				}
			]
		},
		"bright-addons/fluent-forms-styler": {
			"panels": [
				{
					"title": __( "Form", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "formId",
							"type": "source",
							"label": __( "Form", 'bright-addons-blocks-library' ),
							"source": "fluentForms",
							"placeholder": __( "— Choose a form —", 'bright-addons-blocks-library' ),
							"empty": __( "No Fluent Forms forms yet. Create a form in Fluent Forms first, then choose it here.", 'bright-addons-blocks-library' )
						},
						{
							"key": "hideLabels",
							"type": "toggle",
							"label": __( "Hide field labels", 'bright-addons-blocks-library' ),
							"help": __( "Labels stay readable for screen readers. Add placeholders to your fields so visitors still know what to type.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "fieldStyle",
							"type": "buttons",
							"label": __( "Field style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "outlined",
									"label": __( "Outlined", 'bright-addons-blocks-library' )
								},
								{
									"value": "filled",
									"label": __( "Filled", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 30
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between fields (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						},
						{
							"key": "buttonAlign",
							"type": "buttons",
							"label": __( "Button", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card around the form", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldBg",
							"type": "color",
							"label": __( "Field background", 'bright-addons-blocks-library' )
						},
						{
							"key": "borderColor",
							"type": "color",
							"label": __( "Field border", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Focus and accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Field text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonBg",
							"type": "color",
							"label": __( "Button background", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "color",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "errorColor",
							"type": "color",
							"label": __( "Errors", 'bright-addons-blocks-library' )
						},
						{
							"key": "successColor",
							"type": "color",
							"label": __( "Success message", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/form": {
			"panels": [
				{
					"title": __( "Fields", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "fields",
							"type": "repeater",
							"label": __( "Fields", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"type": "text",
								"label": __( "New field", 'bright-addons-blocks-library' ),
								"placeholder": __( "", 'bright-addons-blocks-library' ),
								"required": false,
								"width": "100",
								"options": "",
								"help": __( "", 'bright-addons-blocks-library' ),
								"value": ""
							},
							"fields": [
								{
									"key": "type",
									"type": "select",
									"label": __( "Type", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "text",
											"label": __( "Text", 'bright-addons-blocks-library' )
										},
										{
											"value": "email",
											"label": __( "Email", 'bright-addons-blocks-library' )
										},
										{
											"value": "phone",
											"label": __( "Phone", 'bright-addons-blocks-library' )
										},
										{
											"value": "number",
											"label": __( "Number", 'bright-addons-blocks-library' )
										},
										{
											"value": "url",
											"label": __( "Website (URL)", 'bright-addons-blocks-library' )
										},
										{
											"value": "date",
											"label": __( "Date", 'bright-addons-blocks-library' )
										},
										{
											"value": "textarea",
											"label": __( "Paragraph (textarea)", 'bright-addons-blocks-library' )
										},
										{
											"value": "select",
											"label": __( "Dropdown", 'bright-addons-blocks-library' )
										},
										{
											"value": "radio",
											"label": __( "Radio buttons", 'bright-addons-blocks-library' )
										},
										{
											"value": "checkboxes",
											"label": __( "Checkboxes", 'bright-addons-blocks-library' )
										},
										{
											"value": "checkbox",
											"label": __( "Single checkbox", 'bright-addons-blocks-library' )
										},
										{
											"value": "consent",
											"label": __( "Consent (GDPR) checkbox", 'bright-addons-blocks-library' )
										},
										{
											"value": "hidden",
											"label": __( "Hidden", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' ),
									"help": __( "For checkboxes this is the text next to the box (links allowed).", 'bright-addons-blocks-library' )
								},
								{
									"key": "placeholder",
									"type": "text",
									"label": __( "Placeholder", 'bright-addons-blocks-library' ),
									"show": {
										"type": [
											"text",
											"email",
											"phone",
											"number",
											"url",
											"textarea",
											"select"
										]
									},
									"help": __( "For a dropdown this is the empty first choice.", 'bright-addons-blocks-library' )
								},
								{
									"key": "options",
									"type": "textarea",
									"label": __( "Options (one per line)", 'bright-addons-blocks-library' ),
									"rows": 4,
									"show": {
										"type": [
											"select",
											"radio",
											"checkboxes"
										]
									}
								},
								{
									"key": "required",
									"type": "toggle",
									"label": __( "Required", 'bright-addons-blocks-library' )
								},
								{
									"key": "width",
									"type": "buttons",
									"label": __( "Width on desktop", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "100",
											"label": __( "100%", 'bright-addons-blocks-library' )
										},
										{
											"value": "50",
											"label": __( "50%", 'bright-addons-blocks-library' )
										},
										{
											"value": "33",
											"label": __( "33%", 'bright-addons-blocks-library' )
										}
									],
									"help": __( "Fields are always full width on phones.", 'bright-addons-blocks-library' )
								},
								{
									"key": "help",
									"type": "text",
									"label": __( "Help text", 'bright-addons-blocks-library' )
								},
								{
									"key": "value",
									"type": "text",
									"label": __( "Default value", 'bright-addons-blocks-library' ),
									"help": __( "Checkbox: type \"checked\" to tick it. Checkboxes: separate choices with commas.", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "formName",
							"type": "text",
							"label": __( "Form name", 'bright-addons-blocks-library' ),
							"help": __( "Shown in the email subject and in Bright Blocks → Form Submissions.", 'bright-addons-blocks-library' )
						},
						{
							"key": "proNote",
							"type": "notice",
							"label": __( "Need multi-step forms, conditional logic, file uploads or integrations? The advanced Form Builder is coming to Bright Addons Pro.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Submit and messages", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "submitText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonAlign",
							"type": "buttons",
							"label": __( "Button", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "afterSubmit",
							"type": "buttons",
							"label": __( "After submit", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "message",
									"label": __( "Show message", 'bright-addons-blocks-library' )
								},
								{
									"value": "redirect",
									"label": __( "Go to a page", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "redirectUrl",
							"type": "url",
							"label": __( "Redirect to", 'bright-addons-blocks-library' ),
							"show": {
								"afterSubmit": "redirect"
							}
						},
						{
							"key": "successMessage",
							"type": "textarea",
							"label": __( "Success message", 'bright-addons-blocks-library' ),
							"rows": 2
						},
						{
							"key": "errorMessage",
							"type": "textarea",
							"label": __( "Error message", 'bright-addons-blocks-library' ),
							"rows": 2
						}
					]
				},
				{
					"title": __( "Email and entries", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "sendEmail",
							"type": "toggle",
							"label": __( "Email me each submission", 'bright-addons-blocks-library' )
						},
						{
							"key": "emailTo",
							"type": "text",
							"label": __( "Send to", 'bright-addons-blocks-library' ),
							"show": {
								"sendEmail": true
							},
							"help": __( "Comma-separated email addresses. Leave empty to use the site admin email. Never shown on the page.", 'bright-addons-blocks-library' )
						},
						{
							"key": "emailSubject",
							"type": "text",
							"label": __( "Email subject", 'bright-addons-blocks-library' ),
							"show": {
								"sendEmail": true
							},
							"help": __( "You can use {form_name} and {site_name}.", 'bright-addons-blocks-library' )
						},
						{
							"key": "saveEntries",
							"type": "toggle",
							"label": __( "Save submissions in the dashboard (on by default)", 'bright-addons-blocks-library' ),
							"help": __( "Every submission is saved automatically under Bright Blocks → Form Submissions.", 'bright-addons-blocks-library' )
						},
						{
							"key": "mailNote",
							"type": "notice",
							"label": __( "Replies go to the first email field. If emails do not arrive, set up an SMTP plugin on your site.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "labelPosition",
							"type": "buttons",
							"label": __( "Labels", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "above",
									"label": __( "Above field", 'bright-addons-blocks-library' )
								},
								{
									"value": "hidden",
									"label": __( "Placeholder only", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "Hidden labels stay readable for screen readers.", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldStyle",
							"type": "buttons",
							"label": __( "Field style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "outlined",
									"label": __( "Outlined", 'bright-addons-blocks-library' )
								},
								{
									"value": "filled",
									"label": __( "Filled", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 30
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between fields (px)", 'bright-addons-blocks-library' ),
							"min": 8,
							"max": 48
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card around the form", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Focus and accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldBg",
							"type": "color",
							"label": __( "Field background", 'bright-addons-blocks-library' )
						},
						{
							"key": "borderColor",
							"type": "color",
							"label": __( "Field border", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldText",
							"type": "color",
							"label": __( "Field text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonBg",
							"type": "color",
							"label": __( "Button background", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonColor",
							"type": "color",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "errorColor",
							"type": "color",
							"label": __( "Errors", 'bright-addons-blocks-library' )
						},
						{
							"key": "successColor",
							"type": "color",
							"label": __( "Success message", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/gravity-forms-styler": {
			"panels": [
				{
					"title": __( "Form", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "formId",
							"type": "source",
							"label": __( "Form", 'bright-addons-blocks-library' ),
							"source": "gravityForms",
							"placeholder": __( "— Choose a form —", 'bright-addons-blocks-library' ),
							"empty": __( "No Gravity Forms forms yet. Create a form in Gravity Forms first, then choose it here.", 'bright-addons-blocks-library' )
						},
						{
							"key": "showTitle",
							"type": "toggle",
							"label": __( "Show form title", 'bright-addons-blocks-library' )
						},
						{
							"key": "showDescription",
							"type": "toggle",
							"label": __( "Show form description", 'bright-addons-blocks-library' )
						},
						{
							"key": "ajax",
							"type": "toggle",
							"label": __( "Send without page reload", 'bright-addons-blocks-library' )
						},
						{
							"key": "gfTheme",
							"type": "select",
							"label": __( "Gravity Forms theme", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "gravity-theme",
									"label": __( "Basic (best for styling here)", 'bright-addons-blocks-library' )
								},
								{
									"value": "orbital",
									"label": __( "Orbital", 'bright-addons-blocks-library' )
								},
								{
									"value": "",
									"label": __( "As set in the form", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "Needs Gravity Forms 2.7 or newer.", 'bright-addons-blocks-library' )
						},
						{
							"key": "hideLabels",
							"type": "toggle",
							"label": __( "Hide field labels", 'bright-addons-blocks-library' ),
							"help": __( "Labels stay readable for screen readers. Add placeholders to your fields so visitors still know what to type.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "fieldStyle",
							"type": "buttons",
							"label": __( "Field style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "outlined",
									"label": __( "Outlined", 'bright-addons-blocks-library' )
								},
								{
									"value": "filled",
									"label": __( "Filled", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 30
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between fields (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						},
						{
							"key": "buttonAlign",
							"type": "buttons",
							"label": __( "Button", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card around the form", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldBg",
							"type": "color",
							"label": __( "Field background", 'bright-addons-blocks-library' )
						},
						{
							"key": "borderColor",
							"type": "color",
							"label": __( "Field border", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Focus and accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Field text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonBg",
							"type": "color",
							"label": __( "Button background", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "color",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "errorColor",
							"type": "color",
							"label": __( "Errors", 'bright-addons-blocks-library' )
						},
						{
							"key": "successColor",
							"type": "color",
							"label": __( "Success message", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/hero-slider": {
			"panels": [
				{
					"title": __( "Slides", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "slides",
							"type": "repeater",
							"label": __( "Slides", 'bright-addons-blocks-library' ),
							"itemLabel": "title",
							"newItem": {
								"bgType": "image",
								"image": {},
								"video": {},
								"preTitle": "",
								"title": __( "New slide", 'bright-addons-blocks-library' ),
								"text": "",
								"btnText": "Learn more",
								"btnUrl": "#",
								"btn2Text": "",
								"btn2Url": "",
								"overlay": "#14122b",
								"overlayOpacity": 40,
								"contentAlign": "left"
							},
							"fields": [
								{
									"key": "bgType",
									"type": "buttons",
									"label": __( "Background", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "image",
											"label": __( "Image", 'bright-addons-blocks-library' )
										},
										{
											"value": "video",
											"label": __( "Video", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "image",
									"type": "media",
									"label": __( "Image (also the poster of a video)", 'bright-addons-blocks-library' )
								},
								{
									"key": "video",
									"type": "file",
									"label": __( "Video (.mp4 or .webm)", 'bright-addons-blocks-library' ),
									"allowedTypes": [
										"video"
									],
									"show": {
										"bgType": "video"
									},
									"help": __( "Plays muted and on a loop, only while its slide is shown. Keep it short and small (under about 5 MB).", 'bright-addons-blocks-library' )
								},
								{
									"key": "preTitle",
									"type": "text",
									"label": __( "Small text above the title", 'bright-addons-blocks-library' )
								},
								{
									"key": "title",
									"type": "text",
									"label": __( "Title", 'bright-addons-blocks-library' )
								},
								{
									"key": "text",
									"type": "textarea",
									"label": __( "Text", 'bright-addons-blocks-library' )
								},
								{
									"key": "btnText",
									"type": "text",
									"label": __( "Button text", 'bright-addons-blocks-library' )
								},
								{
									"key": "btnUrl",
									"type": "url",
									"label": __( "Button link", 'bright-addons-blocks-library' )
								},
								{
									"key": "btn2Text",
									"type": "text",
									"label": __( "Second button text", 'bright-addons-blocks-library' )
								},
								{
									"key": "btn2Url",
									"type": "url",
									"label": __( "Second button link", 'bright-addons-blocks-library' )
								},
								{
									"key": "contentAlign",
									"type": "buttons",
									"label": __( "Text position", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "left",
											"label": __( "Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "center",
											"label": __( "Center", 'bright-addons-blocks-library' )
										},
										{
											"value": "right",
											"label": __( "Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "overlay",
									"type": "color",
									"label": __( "Overlay color", 'bright-addons-blocks-library' )
								},
								{
									"key": "overlayOpacity",
									"type": "range",
									"label": __( "Overlay strength (%)", 'bright-addons-blocks-library' ),
									"min": 0,
									"max": 95
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "height",
							"type": "range",
							"label": __( "Height", 'bright-addons-blocks-library' ),
							"min": 20,
							"max": 1200
						},
						{
							"key": "heightUnit",
							"type": "buttons",
							"label": __( "Height unit", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "vh",
									"label": __( "% of screen (vh)", 'bright-addons-blocks-library' )
								},
								{
									"value": "px",
									"label": __( "Pixels", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "heightMobile",
							"type": "range",
							"label": __( "Height on phones (0 = same)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 1200
						},
						{
							"key": "contentWidth",
							"type": "range",
							"label": __( "Content max width (px)", 'bright-addons-blocks-library' ),
							"min": 480,
							"max": 1600,
							"step": 10
						},
						{
							"key": "titleSize",
							"type": "range",
							"label": __( "Title size (px, desktop)", 'bright-addons-blocks-library' ),
							"min": 24,
							"max": 96
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAnim",
							"type": "select",
							"label": __( "Text animation on each slide", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "fade-up",
									"label": __( "Fade up", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom",
									"label": __( "Zoom", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-left",
									"label": __( "Slide from the right", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open button links in a new tab", 'bright-addons-blocks-library' )
						},
						{
							"key": "videoOnMobile",
							"type": "toggle",
							"label": __( "Play videos on phones", 'bright-addons-blocks-library' ),
							"help": __( "Off: phones show the image instead, which saves data.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Slider", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "transition",
							"type": "buttons",
							"label": __( "Transition", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide",
									"label": __( "Slide", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "speed",
							"type": "range",
							"label": __( "Transition speed (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50
						},
						{
							"key": "motion",
							"type": "select",
							"label": __( "Motion effect", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-in",
									"label": __( "Ken Burns zoom in", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-out",
									"label": __( "Ken Burns zoom out", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-left",
									"label": __( "Pan left", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-right",
									"label": __( "Pan right", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-up",
									"label": __( "Pan up", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-down",
									"label": __( "Pan down", 'bright-addons-blocks-library' )
								},
								{
									"value": "random",
									"label": __( "Mixed (a different one per slide)", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "A slow zoom or pan on the image of the active slide. Visitors who prefer reduced motion see still images.", 'bright-addons-blocks-library' )
						},
						{
							"key": "autoplay",
							"type": "toggle",
							"label": __( "Autoplay", 'bright-addons-blocks-library' )
						},
						{
							"key": "interval",
							"type": "range",
							"label": __( "Time per slide (ms)", 'bright-addons-blocks-library' ),
							"min": 2000,
							"max": 20000,
							"step": 500,
							"show": {
								"autoplay": true
							}
						},
						{
							"key": "pauseOnHover",
							"type": "toggle",
							"label": __( "Pause on hover", 'bright-addons-blocks-library' ),
							"show": {
								"autoplay": true
							}
						},
						{
							"key": "loop",
							"type": "toggle",
							"label": __( "Go back to the first slide after the last", 'bright-addons-blocks-library' )
						},
						{
							"key": "showArrows",
							"type": "toggle",
							"label": __( "Arrows", 'bright-addons-blocks-library' )
						},
						{
							"key": "showDots",
							"type": "toggle",
							"label": __( "Dots", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "btnBg",
							"type": "color",
							"label": __( "Button", 'bright-addons-blocks-library' )
						},
						{
							"key": "btnText",
							"type": "color",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "btn2Color",
							"type": "color",
							"label": __( "Second button", 'bright-addons-blocks-library' )
						},
						{
							"key": "arrowBg",
							"type": "color",
							"label": __( "Arrow background", 'bright-addons-blocks-library' )
						},
						{
							"key": "arrowColor",
							"type": "color",
							"label": __( "Arrow icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "dotColor",
							"type": "color",
							"label": __( "Active dot", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				},
				{
					"title": __( "Layout width", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "heroStretch",
							"type": "toggle",
							"label": __( "Full width layout", 'bright-addons-blocks-library' ),
							"help": __( "The slider fills the whole screen width, also inside a boxed page or section.", 'bright-addons-blocks-library' )
						},
						{
							"key": "heroContent",
							"type": "buttons",
							"label": __( "Content container", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "boxed",
									"label": __( "Boxed", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full width", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "Boxed uses the Content width setting.", 'bright-addons-blocks-library' )
						},
						{
							"key": "heroPadX",
							"type": "range",
							"label": __( "Content side space (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 200,
							"help": __( "-1 uses the default.", 'bright-addons-blocks-library' )
						},
						{
							"key": "heroPadXM",
							"type": "range",
							"label": __( "Content side space on phones (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 80
						}
					]
				},
				{
					"title": __( "Item animations", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "animPre",
							"type": "select",
							"label": __( "Pre-title", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Same as the block", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-up",
									"label": __( "Fade up", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-down",
									"label": __( "Fade down", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom",
									"label": __( "Zoom in", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-out",
									"label": __( "Zoom out", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-left",
									"label": __( "Slide from the right", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-right",
									"label": __( "Slide from the left", 'bright-addons-blocks-library' )
								},
								{
									"value": "flip",
									"label": __( "Flip", 'bright-addons-blocks-library' )
								},
								{
									"value": "blur",
									"label": __( "Blur in", 'bright-addons-blocks-library' )
								},
								{
									"value": "bounce",
									"label": __( "Bounce", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "animTitle",
							"type": "select",
							"label": __( "Heading", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Same as the block", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-up",
									"label": __( "Fade up", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-down",
									"label": __( "Fade down", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom",
									"label": __( "Zoom in", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-out",
									"label": __( "Zoom out", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-left",
									"label": __( "Slide from the right", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-right",
									"label": __( "Slide from the left", 'bright-addons-blocks-library' )
								},
								{
									"value": "flip",
									"label": __( "Flip", 'bright-addons-blocks-library' )
								},
								{
									"value": "blur",
									"label": __( "Blur in", 'bright-addons-blocks-library' )
								},
								{
									"value": "bounce",
									"label": __( "Bounce", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "animText",
							"type": "select",
							"label": __( "Text", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Same as the block", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-up",
									"label": __( "Fade up", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-down",
									"label": __( "Fade down", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom",
									"label": __( "Zoom in", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-out",
									"label": __( "Zoom out", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-left",
									"label": __( "Slide from the right", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-right",
									"label": __( "Slide from the left", 'bright-addons-blocks-library' )
								},
								{
									"value": "flip",
									"label": __( "Flip", 'bright-addons-blocks-library' )
								},
								{
									"value": "blur",
									"label": __( "Blur in", 'bright-addons-blocks-library' )
								},
								{
									"value": "bounce",
									"label": __( "Bounce", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "animButtons",
							"type": "select",
							"label": __( "Buttons", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Same as the block", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-up",
									"label": __( "Fade up", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade-down",
									"label": __( "Fade down", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom",
									"label": __( "Zoom in", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-out",
									"label": __( "Zoom out", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-left",
									"label": __( "Slide from the right", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide-right",
									"label": __( "Slide from the left", 'bright-addons-blocks-library' )
								},
								{
									"value": "flip",
									"label": __( "Flip", 'bright-addons-blocks-library' )
								},
								{
									"value": "blur",
									"label": __( "Blur in", 'bright-addons-blocks-library' )
								},
								{
									"value": "bounce",
									"label": __( "Bounce", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "animDuration",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"help": __( "0 uses the default (800).", 'bright-addons-blocks-library' )
						},
						{
							"key": "animStep",
							"type": "range",
							"label": __( "Delay between items (ms)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 1500,
							"step": 10,
							"help": __( "-1 uses the default (120).", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Item style", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "preColor",
							"type": "color",
							"label": __( "Pre-title color", 'bright-addons-blocks-library' )
						},
						{
							"key": "preBg",
							"type": "color",
							"label": __( "Pre-title background", 'bright-addons-blocks-library' ),
							"help": __( "Shows the pre-title as a pill.", 'bright-addons-blocks-library' )
						},
						{
							"key": "preSize",
							"type": "range",
							"label": __( "Pre-title size (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 40,
							"help": __( "0 uses the default.", 'bright-addons-blocks-library' )
						},
						{
							"key": "preWeight",
							"type": "select",
							"label": __( "Pre-title weight", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Default", 'bright-addons-blocks-library' )
								},
								{
									"value": "300",
									"label": __( "Light", 'bright-addons-blocks-library' )
								},
								{
									"value": "400",
									"label": __( "Normal", 'bright-addons-blocks-library' )
								},
								{
									"value": "500",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "600",
									"label": __( "Semi bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "700",
									"label": __( "Bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "800",
									"label": __( "Extra bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "900",
									"label": __( "Black", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "preSpacing",
							"type": "range",
							"label": __( "Space below the pre-title (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 80
						},
						{
							"key": "titleSizeT",
							"type": "range",
							"label": __( "Heading size on tablets (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 120,
							"help": __( "0 uses the desktop size.", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleSizeM",
							"type": "range",
							"label": __( "Heading size on phones (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 96
						},
						{
							"key": "titleWeight",
							"type": "select",
							"label": __( "Heading weight", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Default", 'bright-addons-blocks-library' )
								},
								{
									"value": "300",
									"label": __( "Light", 'bright-addons-blocks-library' )
								},
								{
									"value": "400",
									"label": __( "Normal", 'bright-addons-blocks-library' )
								},
								{
									"value": "500",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "600",
									"label": __( "Semi bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "700",
									"label": __( "Bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "800",
									"label": __( "Extra bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "900",
									"label": __( "Black", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "titleSpacing",
							"type": "range",
							"label": __( "Space below the heading (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 80
						},
						{
							"key": "titleGrad1",
							"type": "color",
							"label": __( "Heading gradient first color", 'bright-addons-blocks-library' ),
							"help": __( "Set both colors for gradient heading text.", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleGrad2",
							"type": "color",
							"label": __( "Heading gradient second color", 'bright-addons-blocks-library' )
						},
						{
							"key": "textSize",
							"type": "range",
							"label": __( "Text size (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 40,
							"help": __( "0 uses the default.", 'bright-addons-blocks-library' )
						},
						{
							"key": "textSizeM",
							"type": "range",
							"label": __( "Text size on phones (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 32
						},
						{
							"key": "textWidth",
							"type": "range",
							"label": __( "Text width (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 1600,
							"step": 10,
							"help": __( "0 uses the default.", 'bright-addons-blocks-library' )
						},
						{
							"key": "textSpacing",
							"type": "range",
							"label": __( "Space below the text (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 80
						},
						{
							"key": "btnSize",
							"type": "range",
							"label": __( "Button text size (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 32
						},
						{
							"key": "btnWeight",
							"type": "select",
							"label": __( "Button weight", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Default", 'bright-addons-blocks-library' )
								},
								{
									"value": "300",
									"label": __( "Light", 'bright-addons-blocks-library' )
								},
								{
									"value": "400",
									"label": __( "Normal", 'bright-addons-blocks-library' )
								},
								{
									"value": "500",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "600",
									"label": __( "Semi bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "700",
									"label": __( "Bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "800",
									"label": __( "Extra bold", 'bright-addons-blocks-library' )
								},
								{
									"value": "900",
									"label": __( "Black", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "btnRadius",
							"type": "range",
							"label": __( "Button roundness (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 100
						},
						{
							"key": "btnPadY",
							"type": "range",
							"label": __( "Button height space (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 60
						},
						{
							"key": "btnPadX",
							"type": "range",
							"label": __( "Button side space (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 120
						},
						{
							"key": "btnGap",
							"type": "range",
							"label": __( "Space between buttons (px)", 'bright-addons-blocks-library' ),
							"min": -1,
							"max": 80
						}
					]
				},
				{
					"title": __( "Background animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bgAnim",
							"type": "select",
							"label": __( "Background animation", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Same as Motion", 'bright-addons-blocks-library' )
								},
								{
									"value": "breathe",
									"label": __( "Breathe (slow zoom in and out)", 'bright-addons-blocks-library' )
								},
								{
									"value": "drift",
									"label": __( "Drift", 'bright-addons-blocks-library' )
								},
								{
									"value": "sway",
									"label": __( "Sway left and right", 'bright-addons-blocks-library' )
								},
								{
									"value": "rotate",
									"label": __( "Slow turn", 'bright-addons-blocks-library' )
								},
								{
									"value": "blur-in",
									"label": __( "Blur in", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "bgAnimSpeed",
							"type": "range",
							"label": __( "Animation length (seconds)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60,
							"help": __( "0 uses the default (14).", 'bright-addons-blocks-library' )
						},
						{
							"key": "glow",
							"type": "toggle",
							"label": __( "Moving color light", 'bright-addons-blocks-library' ),
							"help": __( "A soft animated gradient above the background.", 'bright-addons-blocks-library' )
						},
						{
							"key": "glowColor1",
							"type": "color",
							"label": __( "Light first color", 'bright-addons-blocks-library' ),
							"show": {
								"glow": true
							}
						},
						{
							"key": "glowColor2",
							"type": "color",
							"label": __( "Light second color", 'bright-addons-blocks-library' ),
							"show": {
								"glow": true
							}
						},
						{
							"key": "glowColor3",
							"type": "color",
							"label": __( "Light third color", 'bright-addons-blocks-library' ),
							"show": {
								"glow": true
							}
						},
						{
							"key": "glowOpacity",
							"type": "range",
							"label": __( "Light strength (%)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 100,
							"show": {
								"glow": true
							}
						},
						{
							"key": "glowSpeed",
							"type": "range",
							"label": __( "Light speed (seconds)", 'bright-addons-blocks-library' ),
							"min": 3,
							"max": 60,
							"show": {
								"glow": true
							}
						},
						{
							"key": "glowBlend",
							"type": "select",
							"label": __( "Light blend mode", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "soft-light",
									"label": __( "Soft light", 'bright-addons-blocks-library' )
								},
								{
									"value": "overlay",
									"label": __( "Overlay", 'bright-addons-blocks-library' )
								},
								{
									"value": "screen",
									"label": __( "Screen", 'bright-addons-blocks-library' )
								},
								{
									"value": "color",
									"label": __( "Color", 'bright-addons-blocks-library' )
								},
								{
									"value": "multiply",
									"label": __( "Multiply", 'bright-addons-blocks-library' )
								},
								{
									"value": "normal",
									"label": __( "Normal", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"glow": true
							}
						}
					]
				}
			]
		},
		"bright-addons/image-gallery": {
			"panels": [
				{
					"title": __( "Images", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "useFilter",
							"type": "toggle",
							"label": __( "Filter by category", 'bright-addons-blocks-library' ),
							"help": __( "Sort the images into groups. Visitors see buttons (All, Interior, Exterior…) that show one group at a time.", 'bright-addons-blocks-library' )
						},
						{
							"key": "images",
							"type": "gallery",
							"label": __( "Images", 'bright-addons-blocks-library' ),
							"show": {
								"useFilter": false
							}
						},
						{
							"key": "filterGroups",
							"type": "repeater",
							"label": __( "Groups", 'bright-addons-blocks-library' ),
							"itemLabel": "name",
							"newItem": {
								"name": "New group",
								"images": []
							},
							"fields": [
								{
									"key": "name",
									"type": "text",
									"label": __( "Group name", 'bright-addons-blocks-library' )
								},
								{
									"key": "images",
									"type": "gallery",
									"label": __( "Images in this group", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"useFilter": true
							}
						},
						{
							"key": "allLabel",
							"type": "text",
							"label": __( "\"All\" button text", 'bright-addons-blocks-library' ),
							"show": {
								"useFilter": true
							}
						},
						{
							"key": "filterAlign",
							"type": "buttons",
							"label": __( "Buttons alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"useFilter": true
							}
						},
						{
							"key": "imageSize",
							"type": "select",
							"label": __( "Image size in the grid", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "thumbnail",
									"label": __( "Thumbnail", 'bright-addons-blocks-library' )
								},
								{
									"value": "medium",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "medium_large",
									"label": __( "Medium large", 'bright-addons-blocks-library' )
								},
								{
									"value": "large",
									"label": __( "Large", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full size", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "linkTo",
							"type": "select",
							"label": __( "Click opens", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "lightbox",
									"label": __( "Lightbox", 'bright-addons-blocks-library' )
								},
								{
									"value": "file",
									"label": __( "Image file", 'bright-addons-blocks-library' )
								},
								{
									"value": "attachment",
									"label": __( "Attachment page", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "Nothing", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "galLayout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "grid",
									"label": __( "Grid", 'bright-addons-blocks-library' )
								},
								{
									"value": "masonry",
									"label": __( "Masonry", 'bright-addons-blocks-library' )
								},
								{
									"value": "carousel",
									"label": __( "Carousel", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "carouselArrows",
							"type": "toggle",
							"label": __( "Arrows", 'bright-addons-blocks-library' ),
							"show": {
								"galLayout": "carousel"
							}
						},
						{
							"key": "carouselAutoplay",
							"type": "toggle",
							"label": __( "Autoplay", 'bright-addons-blocks-library' ),
							"show": {
								"galLayout": "carousel"
							}
						},
						{
							"key": "carouselInterval",
							"type": "range",
							"label": __( "Autoplay delay (ms)", 'bright-addons-blocks-library' ),
							"min": 2000,
							"max": 10000,
							"step": 500,
							"show": {
								"galLayout": "carousel"
							}
						},
						{
							"key": "columns",
							"type": "range",
							"label": __( "Columns (images per view in a carousel)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 6
						},
						{
							"key": "mobileColumns",
							"type": "range",
							"label": __( "Columns on phones", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 3
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Gap (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						},
						{
							"key": "ratio",
							"type": "select",
							"label": __( "Image shape (masonry keeps the original shape)", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "1/1",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "Landscape 4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/2",
									"label": __( "Landscape 3:2", 'bright-addons-blocks-library' )
								},
								{
									"value": "16/9",
									"label": __( "Wide 16:9", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/4",
									"label": __( "Portrait 3:4", 'bright-addons-blocks-library' )
								},
								{
									"value": "auto",
									"label": __( "Original", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 40
						}
					]
				},
				{
					"title": __( "Captions and hover", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "captionSource",
							"type": "select",
							"label": __( "Caption", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "caption",
									"label": __( "Image caption", 'bright-addons-blocks-library' )
								},
								{
									"value": "title",
									"label": __( "Image title", 'bright-addons-blocks-library' )
								},
								{
									"value": "alt",
									"label": __( "Alternative text", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "captionPosition",
							"type": "select",
							"label": __( "Caption position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "below",
									"label": __( "Below the image", 'bright-addons-blocks-library' )
								},
								{
									"value": "overlay",
									"label": __( "On the image", 'bright-addons-blocks-library' )
								},
								{
									"value": "hover",
									"label": __( "On the image, on hover", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"captionSource": [
									"caption",
									"title",
									"alt"
								]
							}
						},
						{
							"key": "hover",
							"type": "select",
							"label": __( "Hover effect", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "zoom",
									"label": __( "Zoom", 'bright-addons-blocks-library' )
								},
								{
									"value": "lift",
									"label": __( "Lift", 'bright-addons-blocks-library' )
								},
								{
									"value": "grayscale",
									"label": __( "Gray to color", 'bright-addons-blocks-library' )
								},
								{
									"value": "darken",
									"label": __( "Darken", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "captionBg",
							"type": "color",
							"label": __( "Caption background (on the image)", 'bright-addons-blocks-library' )
						},
						{
							"key": "captionColor",
							"type": "color",
							"label": __( "Caption text", 'bright-addons-blocks-library' )
						},
						{
							"key": "filterBg",
							"type": "color",
							"label": __( "Active filter button", 'bright-addons-blocks-library' )
						},
						{
							"key": "filterText",
							"type": "color",
							"label": __( "Active filter text", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/image-mask": {
			"panels": [
				{
					"title": __( "Image", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "image",
							"type": "media",
							"label": __( "Image", 'bright-addons-blocks-library' )
						},
						{
							"key": "shape",
							"type": "select",
							"label": __( "Shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "circle",
									"label": __( "Circle", 'bright-addons-blocks-library' )
								},
								{
									"value": "squircle",
									"label": __( "Rounded square", 'bright-addons-blocks-library' )
								},
								{
									"value": "blob-1",
									"label": __( "Blob 1", 'bright-addons-blocks-library' )
								},
								{
									"value": "blob-2",
									"label": __( "Blob 2", 'bright-addons-blocks-library' )
								},
								{
									"value": "blob-3",
									"label": __( "Blob 3", 'bright-addons-blocks-library' )
								},
								{
									"value": "blob-morph",
									"label": __( "Morphing blob (animated)", 'bright-addons-blocks-library' )
								},
								{
									"value": "hexagon",
									"label": __( "Hexagon", 'bright-addons-blocks-library' )
								},
								{
									"value": "diamond",
									"label": __( "Diamond", 'bright-addons-blocks-library' )
								},
								{
									"value": "triangle",
									"label": __( "Triangle", 'bright-addons-blocks-library' )
								},
								{
									"value": "star",
									"label": __( "Star", 'bright-addons-blocks-library' )
								},
								{
									"value": "heart",
									"label": __( "Heart", 'bright-addons-blocks-library' )
								},
								{
									"value": "arch",
									"label": __( "Arch", 'bright-addons-blocks-library' )
								},
								{
									"value": "leaf",
									"label": __( "Leaf", 'bright-addons-blocks-library' )
								},
								{
									"value": "brush",
									"label": __( "Brush stroke", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "maskFit",
							"type": "select",
							"label": __( "Shape fit", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "stretch",
									"label": __( "Stretch to the box", 'bright-addons-blocks-library' )
								},
								{
									"value": "contain",
									"label": __( "Fit inside", 'bright-addons-blocks-library' )
								},
								{
									"value": "cover",
									"label": __( "Fill and crop", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "ratio",
							"type": "select",
							"label": __( "Box shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "1/1",
									"label": __( "Square 1:1", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/5",
									"label": __( "Portrait 4:5", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/4",
									"label": __( "Portrait 3:4", 'bright-addons-blocks-library' )
								},
								{
									"value": "2/3",
									"label": __( "Portrait 2:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "Landscape 4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/2",
									"label": __( "Landscape 3:2", 'bright-addons-blocks-library' )
								},
								{
									"value": "16/9",
									"label": __( "Wide 16:9", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "imagePosition",
							"type": "select",
							"label": __( "Image focus", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "center center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "center top",
									"label": __( "Top", 'bright-addons-blocks-library' )
								},
								{
									"value": "center bottom",
									"label": __( "Bottom", 'bright-addons-blocks-library' )
								},
								{
									"value": "left center",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "right center",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "width",
							"type": "range",
							"label": __( "Width (px)", 'bright-addons-blocks-library' ),
							"min": 60,
							"max": 1200,
							"step": 10
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "linkUrl",
							"type": "url",
							"label": __( "Link (optional)", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open the link in a new tab", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Shape behind and motion", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "backdrop",
							"type": "toggle",
							"label": __( "Colored shape behind", 'bright-addons-blocks-library' )
						},
						{
							"key": "backdropX",
							"type": "range",
							"label": __( "Shape behind: move sideways (%)", 'bright-addons-blocks-library' ),
							"min": -30,
							"max": 30,
							"show": {
								"backdrop": true
							}
						},
						{
							"key": "backdropY",
							"type": "range",
							"label": __( "Shape behind: move down (%)", 'bright-addons-blocks-library' ),
							"min": -30,
							"max": 30,
							"show": {
								"backdrop": true
							}
						},
						{
							"key": "backdropRotate",
							"type": "range",
							"label": __( "Shape behind: rotate (deg)", 'bright-addons-blocks-library' ),
							"min": -45,
							"max": 45,
							"show": {
								"backdrop": true
							}
						},
						{
							"key": "motion",
							"type": "select",
							"label": __( "Motion", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "float",
									"label": __( "Float up and down", 'bright-addons-blocks-library' )
								},
								{
									"value": "sway",
									"label": __( "Sway", 'bright-addons-blocks-library' )
								},
								{
									"value": "pulse",
									"label": __( "Breathe", 'bright-addons-blocks-library' )
								},
								{
									"value": "orbit",
									"label": __( "Shape behind circles around", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "motionSpeed",
							"type": "range",
							"label": __( "Motion speed (seconds)", 'bright-addons-blocks-library' ),
							"min": 2,
							"max": 20,
							"step": 0.5
						},
						{
							"key": "hover",
							"type": "select",
							"label": __( "Hover effect", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom",
									"label": __( "Zoom image", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-out",
									"label": __( "Zoom out image", 'bright-addons-blocks-library' )
								},
								{
									"value": "color",
									"label": __( "Gray to color", 'bright-addons-blocks-library' )
								},
								{
									"value": "tilt",
									"label": __( "Tilt shape", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "shadow",
							"type": "range",
							"label": __( "Shadow blur (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "backdropColor",
							"type": "color",
							"label": __( "Shape behind", 'bright-addons-blocks-library' )
						},
						{
							"key": "shadowColor",
							"type": "color",
							"label": __( "Shadow", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/image-slider": {
			"panels": [
				{
					"title": __( "Images", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "images",
							"type": "gallery",
							"label": __( "Images", 'bright-addons-blocks-library' )
						},
						{
							"key": "imageSize",
							"type": "select",
							"label": __( "Image size", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "medium_large",
									"label": __( "Medium large", 'bright-addons-blocks-library' )
								},
								{
									"value": "large",
									"label": __( "Large", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full size", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "linkTo",
							"type": "select",
							"label": __( "Click opens", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "Nothing", 'bright-addons-blocks-library' )
								},
								{
									"value": "file",
									"label": __( "Image file", 'bright-addons-blocks-library' )
								},
								{
									"value": "attachment",
									"label": __( "Attachment page", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "ratio",
							"type": "select",
							"label": __( "Shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "16/9",
									"label": __( "Wide 16:9", 'bright-addons-blocks-library' )
								},
								{
									"value": "21/9",
									"label": __( "Cinema 21:9", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/2",
									"label": __( "Landscape 3:2", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "Landscape 4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "1/1",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/4",
									"label": __( "Portrait 3:4", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 40
						},
						{
							"key": "captionSource",
							"type": "select",
							"label": __( "Caption", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "caption",
									"label": __( "Image caption", 'bright-addons-blocks-library' )
								},
								{
									"value": "title",
									"label": __( "Image title", 'bright-addons-blocks-library' )
								},
								{
									"value": "alt",
									"label": __( "Alternative text", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "captionStyle",
							"type": "buttons",
							"label": __( "Caption style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "overlay",
									"label": __( "On the image", 'bright-addons-blocks-library' )
								},
								{
									"value": "below",
									"label": __( "Below", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"captionSource": [
									"caption",
									"title",
									"alt"
								]
							}
						}
					]
				},
				{
					"title": __( "Slider", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "transition",
							"type": "buttons",
							"label": __( "Transition", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "slide",
									"label": __( "Slide", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "speed",
							"type": "range",
							"label": __( "Transition speed (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50
						},
						{
							"key": "motion",
							"type": "select",
							"label": __( "Motion effect", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-in",
									"label": __( "Ken Burns zoom in", 'bright-addons-blocks-library' )
								},
								{
									"value": "zoom-out",
									"label": __( "Ken Burns zoom out", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-left",
									"label": __( "Pan left", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-right",
									"label": __( "Pan right", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-up",
									"label": __( "Pan up", 'bright-addons-blocks-library' )
								},
								{
									"value": "pan-down",
									"label": __( "Pan down", 'bright-addons-blocks-library' )
								},
								{
									"value": "random",
									"label": __( "Mixed (a different one per slide)", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "A slow zoom or pan on the image of the active slide. Visitors who prefer reduced motion see still images.", 'bright-addons-blocks-library' )
						},
						{
							"key": "autoplay",
							"type": "toggle",
							"label": __( "Autoplay", 'bright-addons-blocks-library' )
						},
						{
							"key": "interval",
							"type": "range",
							"label": __( "Time per slide (ms)", 'bright-addons-blocks-library' ),
							"min": 2000,
							"max": 20000,
							"step": 500,
							"show": {
								"autoplay": true
							}
						},
						{
							"key": "pauseOnHover",
							"type": "toggle",
							"label": __( "Pause on hover", 'bright-addons-blocks-library' ),
							"show": {
								"autoplay": true
							}
						},
						{
							"key": "loop",
							"type": "toggle",
							"label": __( "Go back to the first slide after the last", 'bright-addons-blocks-library' )
						},
						{
							"key": "showArrows",
							"type": "toggle",
							"label": __( "Arrows", 'bright-addons-blocks-library' )
						},
						{
							"key": "showDots",
							"type": "toggle",
							"label": __( "Dots", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "captionBg",
							"type": "color",
							"label": __( "Caption background", 'bright-addons-blocks-library' )
						},
						{
							"key": "captionColor",
							"type": "color",
							"label": __( "Caption text", 'bright-addons-blocks-library' )
						},
						{
							"key": "arrowBg",
							"type": "color",
							"label": __( "Arrow background", 'bright-addons-blocks-library' )
						},
						{
							"key": "arrowColor",
							"type": "color",
							"label": __( "Arrow icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "dotColor",
							"type": "color",
							"label": __( "Active dot", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/image-stack": {
			"panels": [
				{
					"title": __( "Layers", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layers",
							"type": "repeater",
							"label": __( "Layers", 'bright-addons-blocks-library' ),
							"itemLabel": "title",
							"fields": [
								{
									"key": "type",
									"type": "buttons",
									"label": __( "Layer", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "image",
											"label": __( "Image", 'bright-addons-blocks-library' )
										},
										{
											"value": "card",
											"label": __( "Info card", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "image",
									"type": "media",
									"label": __( "Image", 'bright-addons-blocks-library' ),
									"show": {
										"type": "image"
									}
								},
								{
									"key": "ratio",
									"type": "select",
									"label": __( "Image shape", 'bright-addons-blocks-library' ),
									"show": {
										"type": "image"
									},
									"options": [
										{
											"value": "auto",
											"label": __( "Original", 'bright-addons-blocks-library' )
										},
										{
											"value": "1/1",
											"label": __( "Square", 'bright-addons-blocks-library' )
										},
										{
											"value": "4/5",
											"label": __( "Portrait 4:5", 'bright-addons-blocks-library' )
										},
										{
											"value": "3/4",
											"label": __( "Portrait 3:4", 'bright-addons-blocks-library' )
										},
										{
											"value": "4/3",
											"label": __( "Landscape 4:3", 'bright-addons-blocks-library' )
										},
										{
											"value": "16/9",
											"label": __( "Wide 16:9", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' ),
									"allowEmpty": true,
									"show": {
										"type": "card"
									}
								},
								{
									"key": "title",
									"type": "text",
									"label": __( "Title (for images: a name, used as alt text when the image has none)", 'bright-addons-blocks-library' )
								},
								{
									"key": "text",
									"type": "text",
									"label": __( "Text", 'bright-addons-blocks-library' ),
									"show": {
										"type": "card"
									}
								},
								{
									"key": "x",
									"type": "range",
									"label": __( "From left (%)", 'bright-addons-blocks-library' ),
									"min": 0,
									"max": 95
								},
								{
									"key": "y",
									"type": "range",
									"label": __( "From top (%)", 'bright-addons-blocks-library' ),
									"min": 0,
									"max": 95
								},
								{
									"key": "w",
									"type": "range",
									"label": __( "Width (%)", 'bright-addons-blocks-library' ),
									"min": 10,
									"max": 100
								},
								{
									"key": "rotate",
									"type": "range",
									"label": __( "Rotate (deg)", 'bright-addons-blocks-library' ),
									"min": -30,
									"max": 30
								},
								{
									"key": "z",
									"type": "range",
									"label": __( "Layer order (0 = list order)", 'bright-addons-blocks-library' ),
									"min": 0,
									"max": 20,
									"help": __( "Higher numbers sit on top.", 'bright-addons-blocks-library' )
								},
								{
									"key": "float",
									"type": "select",
									"label": __( "Float", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "none",
											"label": __( "None", 'bright-addons-blocks-library' )
										},
										{
											"value": "up",
											"label": __( "Up and down", 'bright-addons-blocks-library' )
										},
										{
											"value": "side",
											"label": __( "Side to side", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "floatDelay",
									"type": "range",
									"label": __( "Float delay (seconds)", 'bright-addons-blocks-library' ),
									"min": 0,
									"max": 10,
									"step": 0.1
								}
							],
							"newItem": {
								"type": "card",
								"image": {},
								"ratio": "4/5",
								"icon": "check-circle",
								"title": __( "New layer", 'bright-addons-blocks-library' ),
								"text": "A short line of text",
								"x": 10,
								"y": 10,
								"w": 50,
								"rotate": 0,
								"z": 0,
								"float": "none",
								"floatDelay": 0
							}
						},
						{
							"key": "notice_layers",
							"type": "notice",
							"label": __( "Layers are placed inside the area below. Keep \"From left\" plus \"Width\" at 100% or less so nothing sticks out.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Area", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "boxRatio",
							"type": "select",
							"label": __( "Area shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "1/1",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "5/4",
									"label": __( "Landscape 5:4", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "Landscape 4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/5",
									"label": __( "Portrait 4:5", 'bright-addons-blocks-library' )
								},
								{
									"value": "16/9",
									"label": __( "Wide 16:9", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "maxWidth",
							"type": "range",
							"label": __( "Max width (px)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 1200,
							"step": 10
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "imageRadius",
							"type": "range",
							"label": __( "Image corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						}
					]
				},
				{
					"title": __( "Motion", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "entrance",
							"type": "select",
							"label": __( "Entrance", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "rise",
									"label": __( "Rise one by one", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade one by one", 'bright-addons-blocks-library' )
								},
								{
									"value": "scale",
									"label": __( "Grow one by one", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "hover",
							"type": "select",
							"label": __( "Hover", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "lift",
									"label": __( "Lift the layer under the pointer", 'bright-addons-blocks-library' )
								},
								{
									"value": "flat",
									"label": __( "Straighten rotated layers", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "floatSpeed",
							"type": "range",
							"label": __( "Float speed (seconds)", 'bright-addons-blocks-library' ),
							"min": 2,
							"max": 16,
							"step": 0.5
						},
						{
							"key": "floatDistance",
							"type": "range",
							"label": __( "Float distance (px)", 'bright-addons-blocks-library' ),
							"min": 2,
							"max": 40
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "cardText",
							"type": "color",
							"label": __( "Card text", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/job-listing": {
			"panels": [
				{
					"title": __( "Jobs", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "jobs",
							"type": "repeater",
							"label": __( "Jobs", 'bright-addons-blocks-library' ),
							"itemLabel": "title",
							"newItem": {
								"title": __( "New position", 'bright-addons-blocks-library' ),
								"department": "",
								"location": "",
								"type": "Full time",
								"salary": "",
								"summary": "",
								"url": "",
								"isNew": false
							},
							"fields": [
								{
									"key": "title",
									"type": "text",
									"label": __( "Job title", 'bright-addons-blocks-library' )
								},
								{
									"key": "department",
									"type": "text",
									"label": __( "Department", 'bright-addons-blocks-library' )
								},
								{
									"key": "location",
									"type": "text",
									"label": __( "Location", 'bright-addons-blocks-library' )
								},
								{
									"key": "type",
									"type": "text",
									"label": __( "Job type", 'bright-addons-blocks-library' ),
									"help": __( "For example Full time, Part time or Contract.", 'bright-addons-blocks-library' )
								},
								{
									"key": "salary",
									"type": "text",
									"label": __( "Salary (optional)", 'bright-addons-blocks-library' )
								},
								{
									"key": "summary",
									"type": "textarea",
									"label": __( "Short description", 'bright-addons-blocks-library' ),
									"rows": 3
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "Apply link", 'bright-addons-blocks-library' )
								},
								{
									"key": "isNew",
									"type": "toggle",
									"label": __( "Mark as new", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Layout and filters", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "list",
									"label": __( "List", 'bright-addons-blocks-library' )
								},
								{
									"value": "cards",
									"label": __( "Cards", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "columns",
							"type": "range",
							"label": __( "Columns", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 4,
							"show": {
								"layout": "cards"
							}
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Job title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "filter",
							"type": "toggle",
							"label": __( "Department buttons", 'bright-addons-blocks-library' )
						},
						{
							"key": "allLabel",
							"type": "text",
							"label": __( "\"All\" button text", 'bright-addons-blocks-library' ),
							"show": {
								"filter": true
							}
						},
						{
							"key": "locationFilter",
							"type": "toggle",
							"label": __( "Location drop-down", 'bright-addons-blocks-library' )
						},
						{
							"key": "typeFilter",
							"type": "toggle",
							"label": __( "Job type drop-down", 'bright-addons-blocks-library' )
						},
						{
							"key": "showCount",
							"type": "toggle",
							"label": __( "Number of open jobs", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "text",
							"label": __( "Apply button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open apply links in a new tab", 'bright-addons-blocks-library' )
						},
						{
							"key": "newLabel",
							"type": "text",
							"label": __( "\"New\" badge text", 'bright-addons-blocks-library' )
						},
						{
							"key": "emptyText",
							"type": "text",
							"label": __( "Text when no job matches", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Job background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Job title", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/lottie": {
			"panels": [
				{
					"title": __( "Animation", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "file",
							"type": "file",
							"label": __( "Lottie file (.json)", 'bright-addons-blocks-library' ),
							"allowedTypes": [
								"application/json"
							],
							"help": __( "Upload a .json file exported from After Effects (Bodymovin) or downloaded from LottieFiles. Until you choose one, a sample animation is shown.", 'bright-addons-blocks-library' )
						},
						{
							"key": "url",
							"type": "url",
							"label": __( "Or a link to a .json file", 'bright-addons-blocks-library' ),
							"help": __( "Used when no file is chosen.", 'bright-addons-blocks-library' )
						},
						{
							"key": "label",
							"type": "text",
							"label": __( "Description for screen readers", 'bright-addons-blocks-library' ),
							"help": __( "Leave empty if the animation is only decoration.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Playback", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "trigger",
							"type": "select",
							"label": __( "Play", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "load",
									"label": __( "When the page loads", 'bright-addons-blocks-library' )
								},
								{
									"value": "view",
									"label": __( "When it scrolls into view", 'bright-addons-blocks-library' )
								},
								{
									"value": "hover",
									"label": __( "On hover", 'bright-addons-blocks-library' )
								},
								{
									"value": "click",
									"label": __( "On click", 'bright-addons-blocks-library' )
								},
								{
									"value": "scroll",
									"label": __( "With the page scroll", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "loop",
							"type": "toggle",
							"label": __( "Loop", 'bright-addons-blocks-library' ),
							"show": {
								"trigger": [
									"load",
									"view",
									"hover"
								]
							}
						},
						{
							"key": "loopCount",
							"type": "range",
							"label": __( "Times to play (0 = forever)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 20,
							"show": {
								"loop": true
							}
						},
						{
							"key": "speed",
							"type": "range",
							"label": __( "Speed", 'bright-addons-blocks-library' ),
							"min": 0.25,
							"max": 3,
							"step": 0.25
						},
						{
							"key": "reverse",
							"type": "toggle",
							"label": __( "Play backwards", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "width",
							"type": "range",
							"label": __( "Width (px)", 'bright-addons-blocks-library' ),
							"min": 40,
							"max": 1200,
							"step": 10
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "linkUrl",
							"type": "url",
							"label": __( "Link", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open the link in a new tab", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bgColor",
							"type": "color",
							"label": __( "Background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/nav-menu": {
			"panels": [
				{
					"title": __( "Menu", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "menu",
							"type": "source",
							"label": __( "Menu", 'bright-addons-blocks-library' ),
							"source": "navMenus",
							"placeholder": __( "— Your pages (until you choose a menu) —", 'bright-addons-blocks-library' ),
							"empty": __( "No menus yet. Create one in Appearance › Menus; until then your top pages are shown.", 'bright-addons-blocks-library' )
						},
						{
							"key": "menuNote",
							"type": "notice",
							"label": __( "Create and edit menus in Appearance › Menus. To add a mega menu, design it in Bright Blocks › Header & Footer (type \"Mega menu\"), then pick it on a top-level menu item.", 'bright-addons-blocks-library' )
						},
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "horizontal",
									"label": __( "Horizontal", 'bright-addons-blocks-library' )
								},
								{
									"value": "vertical",
									"label": __( "Vertical", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "space-between",
									"label": __( "Spread", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"layout": "horizontal"
							}
						},
						{
							"key": "menuLabel",
							"type": "text",
							"label": __( "Menu name for screen readers", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Menu items", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "itemStyle",
							"type": "buttons",
							"label": __( "Hover style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "plain",
									"label": __( "Plain", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								},
								{
									"value": "pill",
									"label": __( "Pill", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between items (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 64
						},
						{
							"key": "itemSize",
							"type": "range",
							"label": __( "Text size (px)", 'bright-addons-blocks-library' ),
							"min": 12,
							"max": 24
						},
						{
							"key": "itemWeight",
							"type": "select",
							"label": __( "Text weight", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "400",
									"label": __( "Regular", 'bright-addons-blocks-library' )
								},
								{
									"value": "500",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "600",
									"label": __( "Semibold", 'bright-addons-blocks-library' )
								},
								{
									"value": "700",
									"label": __( "Bold", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "uppercase",
							"type": "toggle",
							"label": __( "Uppercase", 'bright-addons-blocks-library' )
						},
						{
							"key": "showIndicator",
							"type": "toggle",
							"label": __( "Arrow on items with a dropdown", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Dropdowns and mega menus", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "dropdownStyle",
							"type": "buttons",
							"label": __( "Dropdown style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "modern",
									"label": __( "Modern", 'bright-addons-blocks-library' )
								},
								{
									"value": "simple",
									"label": __( "Simple", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "dropdownTrigger",
							"type": "buttons",
							"label": __( "Open on", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "hover",
									"label": __( "Hover", 'bright-addons-blocks-library' )
								},
								{
									"value": "click",
									"label": __( "Click", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "dropdownAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "slide",
									"label": __( "Slide up", 'bright-addons-blocks-library' )
								},
								{
									"value": "fade",
									"label": __( "Fade", 'bright-addons-blocks-library' )
								},
								{
									"value": "scale",
									"label": __( "Zoom", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "dropdownWidth",
							"type": "range",
							"label": __( "Dropdown width (px)", 'bright-addons-blocks-library' ),
							"min": 160,
							"max": 400
						},
						{
							"key": "megaWidth",
							"type": "range",
							"label": __( "Mega menu width (px)", 'bright-addons-blocks-library' ),
							"min": 400,
							"max": 1400,
							"step": 10,
							"help": __( "Used for mega menus set to \"Auto width\". Mega menus set to \"Full width\" span the whole window.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Mobile menu", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "breakpoint",
							"type": "buttons",
							"label": __( "Switch to the mobile menu on", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "tablet",
									"label": __( "Tablet & phone", 'bright-addons-blocks-library' )
								},
								{
									"value": "mobile",
									"label": __( "Phone", 'bright-addons-blocks-library' )
								},
								{
									"value": "never",
									"label": __( "Never", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "mobileStyle",
							"type": "buttons",
							"label": __( "Mobile menu", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "offcanvas",
									"label": __( "Slide-in panel", 'bright-addons-blocks-library' )
								},
								{
									"value": "dropdown",
									"label": __( "Drop-down", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "offcanvasSide",
							"type": "buttons",
							"label": __( "Panel side", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"mobileStyle": "offcanvas"
							}
						},
						{
							"key": "toggleLabel",
							"type": "text",
							"label": __( "Text next to the menu icon", 'bright-addons-blocks-library' ),
							"help": __( "For example \"Menu\". Leave empty for the icon only.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "linkColor",
							"type": "color",
							"label": __( "Links", 'bright-addons-blocks-library' )
						},
						{
							"key": "hoverColor",
							"type": "color",
							"label": __( "Links on hover", 'bright-addons-blocks-library' )
						},
						{
							"key": "activeColor",
							"type": "color",
							"label": __( "Current page", 'bright-addons-blocks-library' )
						},
						{
							"key": "pillBg",
							"type": "color",
							"label": __( "Pill / hover background", 'bright-addons-blocks-library' )
						},
						{
							"key": "dropBg",
							"type": "color",
							"label": __( "Dropdown background", 'bright-addons-blocks-library' )
						},
						{
							"key": "dropLink",
							"type": "color",
							"label": __( "Dropdown links", 'bright-addons-blocks-library' )
						},
						{
							"key": "dropHover",
							"type": "color",
							"label": __( "Dropdown links on hover", 'bright-addons-blocks-library' )
						},
						{
							"key": "dropHoverBg",
							"type": "color",
							"label": __( "Dropdown hover background", 'bright-addons-blocks-library' )
						},
						{
							"key": "toggleColor",
							"type": "color",
							"label": __( "Mobile menu icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "panelBg",
							"type": "color",
							"label": __( "Mobile menu background", 'bright-addons-blocks-library' )
						},
						{
							"key": "panelLink",
							"type": "color",
							"label": __( "Mobile menu links", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/one-page-scroller": {
			"panels": [
				{
					"title": __( "Sections", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "source",
							"type": "buttons",
							"label": __( "Sections", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "auto",
									"label": __( "Find them", 'bright-addons-blocks-library' )
								},
								{
									"value": "custom",
									"label": __( "Choose", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "note",
							"type": "notice",
							"label": __( "Every top-level Section block on the page gets a dot. The label is the first heading inside it. Give a section an HTML anchor (Advanced panel) to choose its link name.", 'bright-addons-blocks-library' ),
							"show": {
								"source": "auto"
							}
						},
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Sections", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"label": __( "New section", 'bright-addons-blocks-library' ),
								"anchor": ""
							},
							"fields": [
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' )
								},
								{
									"key": "anchor",
									"type": "text",
									"label": __( "HTML anchor of the block", 'bright-addons-blocks-library' ),
									"help": __( "The anchor set in the Advanced panel of the section, without #.", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"source": "custom"
							}
						}
					]
				},
				{
					"title": __( "Settings", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "position",
							"type": "buttons",
							"label": __( "Position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "variant",
							"type": "select",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "dots",
									"label": __( "Dots", 'bright-addons-blocks-library' )
								},
								{
									"value": "lines",
									"label": __( "Lines", 'bright-addons-blocks-library' )
								},
								{
									"value": "numbers",
									"label": __( "Numbers", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "showLabels",
							"type": "select",
							"label": __( "Labels", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "hover",
									"label": __( "On hover", 'bright-addons-blocks-library' )
								},
								{
									"value": "always",
									"label": __( "Always", 'bright-addons-blocks-library' )
								},
								{
									"value": "never",
									"label": __( "Never", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "offset",
							"type": "range",
							"label": __( "Space for a sticky header (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 200
						},
						{
							"key": "snap",
							"type": "toggle",
							"label": __( "Snap to sections while scrolling", 'bright-addons-blocks-library' ),
							"help": __( "The page settles at the start of the nearest section after scrolling. Long sections still scroll freely.", 'bright-addons-blocks-library' )
						},
						{
							"key": "keyboard",
							"type": "toggle",
							"label": __( "Page Up / Page Down jump between sections", 'bright-addons-blocks-library' )
						},
						{
							"key": "hideOnMobile",
							"type": "toggle",
							"label": __( "Hide on phones", 'bright-addons-blocks-library' )
						},
						{
							"key": "menuLabel",
							"type": "text",
							"label": __( "Name for screen readers", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "dotColor",
							"type": "color",
							"label": __( "Dots", 'bright-addons-blocks-library' )
						},
						{
							"key": "activeColor",
							"type": "color",
							"label": __( "Active dot", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelBg",
							"type": "color",
							"label": __( "Label background", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Label text", 'bright-addons-blocks-library' )
						}
					]
				}
			]
		},
		"bright-addons/pdf-viewer": {
			"panels": [
				{
					"title": __( "PDF file", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "fileSource",
							"type": "buttons",
							"label": __( "Source", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "media",
									"label": __( "Media Library", 'bright-addons-blocks-library' )
								},
								{
									"value": "url",
									"label": __( "Web address", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "file",
							"type": "file",
							"label": __( "PDF", 'bright-addons-blocks-library' ),
							"allowedTypes": [
								"application/pdf"
							],
							"show": {
								"fileSource": "media"
							}
						},
						{
							"key": "url",
							"type": "url",
							"label": __( "PDF address", 'bright-addons-blocks-library' ),
							"help": __( "Files on your own site work best. Some sites do not allow their files to be shown on other sites.", 'bright-addons-blocks-library' ),
							"show": {
								"fileSource": "url"
							}
						},
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' ),
							"help": __( "Leave empty to use the file name.", 'bright-addons-blocks-library' )
						},
						{
							"key": "header",
							"type": "toggle",
							"label": __( "Title bar", 'bright-addons-blocks-library' )
						},
						{
							"key": "showSize",
							"type": "toggle",
							"label": __( "Show file size", 'bright-addons-blocks-library' ),
							"show": {
								"header": true,
								"fileSource": "media"
							}
						},
						{
							"key": "downloadText",
							"type": "text",
							"label": __( "Download button", 'bright-addons-blocks-library' ),
							"help": __( "Leave empty to hide the button.", 'bright-addons-blocks-library' )
						},
						{
							"key": "openText",
							"type": "text",
							"label": __( "Open button", 'bright-addons-blocks-library' ),
							"help": __( "Leave empty to hide the button.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Viewer", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "height",
							"type": "range",
							"label": __( "Height (px)", 'bright-addons-blocks-library' ),
							"min": 240,
							"max": 1400,
							"step": 10
						},
						{
							"key": "page",
							"type": "number",
							"label": __( "Start at page", 'bright-addons-blocks-library' )
						},
						{
							"key": "zoom",
							"type": "select",
							"label": __( "Zoom", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "page-width",
									"label": __( "Fit the width", 'bright-addons-blocks-library' )
								},
								{
									"value": "page-fit",
									"label": __( "Whole page", 'bright-addons-blocks-library' )
								},
								{
									"value": "100",
									"label": __( "100%", 'bright-addons-blocks-library' )
								},
								{
									"value": "",
									"label": __( "Browser default", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "toolbar",
							"type": "toggle",
							"label": __( "Viewer toolbar", 'bright-addons-blocks-library' ),
							"help": __( "Some browsers always show their toolbar.", 'bright-addons-blocks-library' )
						},
						{
							"key": "phones",
							"type": "select",
							"label": __( "On phones", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "auto",
									"label": __( "Show the viewer when the browser can", 'bright-addons-blocks-library' )
								},
								{
									"value": "buttons",
									"label": __( "Always show buttons instead", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "Many phone browsers cannot show a PDF inside a page. Visitors then get a card with open and download buttons.", 'bright-addons-blocks-library' )
						},
						{
							"key": "fallbackText",
							"type": "textarea",
							"label": __( "Card text", 'bright-addons-blocks-library' ),
							"rows": 2
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent (icon and buttons)", 'bright-addons-blocks-library' )
						},
						{
							"key": "barBg",
							"type": "color",
							"label": __( "Title bar background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Viewer background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/post-carousel": {
			"panels": [
				{
					"title": __( "Query", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "postType",
							"type": "source",
							"label": __( "Post type", 'bright-addons-blocks-library' ),
							"source": "postTypes",
							"placeholder": __( "Posts", 'bright-addons-blocks-library' ),
							"help": __( "Posts, pages or any custom post type (products, projects, events…).", 'bright-addons-blocks-library' )
						},
						{
							"key": "terms",
							"type": "multicheck",
							"label": __( "Only from these categories, tags or terms", 'bright-addons-blocks-library' ),
							"source": "postTerms",
							"help": __( "Leave empty for all. Terms of other post types are ignored.", 'bright-addons-blocks-library' )
						},
						{
							"key": "count",
							"type": "range",
							"label": __( "Number of posts", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 24
						},
						{
							"key": "orderBy",
							"type": "select",
							"label": __( "Order", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "date",
									"label": __( "Newest first", 'bright-addons-blocks-library' )
								},
								{
									"value": "modified",
									"label": __( "Recently updated", 'bright-addons-blocks-library' )
								},
								{
									"value": "title",
									"label": __( "Title A–Z", 'bright-addons-blocks-library' )
								},
								{
									"value": "menu_order",
									"label": __( "Page order", 'bright-addons-blocks-library' )
								},
								{
									"value": "comment_count",
									"label": __( "Most comments", 'bright-addons-blocks-library' )
								},
								{
									"value": "rand",
									"label": __( "Random", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "offset",
							"type": "range",
							"label": __( "Skip posts", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 20
						},
						{
							"key": "excludeCurrent",
							"type": "toggle",
							"label": __( "Leave out the post being viewed", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "select",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "card",
									"label": __( "Card", 'bright-addons-blocks-library' )
								},
								{
									"value": "overlay",
									"label": __( "Overlay (text on the image)", 'bright-addons-blocks-library' )
								},
								{
									"value": "side",
									"label": __( "Side image", 'bright-addons-blocks-library' )
								},
								{
									"value": "minimal",
									"label": __( "Minimal (no image)", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Gap (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						},
						{
							"key": "showImage",
							"type": "toggle",
							"label": __( "Featured image", 'bright-addons-blocks-library' )
						},
						{
							"key": "ratio",
							"type": "select",
							"label": __( "Image ratio", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "16/10",
									"label": __( "16:10", 'bright-addons-blocks-library' )
								},
								{
									"value": "16/9",
									"label": __( "16:9", 'bright-addons-blocks-library' )
								},
								{
									"value": "4/3",
									"label": __( "4:3", 'bright-addons-blocks-library' )
								},
								{
									"value": "1/1",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "3/4",
									"label": __( "Portrait 3:4", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"showImage": true
							}
						},
						{
							"key": "showCategory",
							"type": "toggle",
							"label": __( "Category or term label", 'bright-addons-blocks-library' )
						},
						{
							"key": "showMeta",
							"type": "toggle",
							"label": __( "Date and reading time", 'bright-addons-blocks-library' )
						},
						{
							"key": "showAuthor",
							"type": "toggle",
							"label": __( "Author", 'bright-addons-blocks-library' ),
							"show": {
								"showMeta": true
							}
						},
						{
							"key": "showExcerpt",
							"type": "toggle",
							"label": __( "Excerpt", 'bright-addons-blocks-library' )
						},
						{
							"key": "excerptLength",
							"type": "range",
							"label": __( "Excerpt length (words)", 'bright-addons-blocks-library' ),
							"min": 5,
							"max": 60,
							"show": {
								"showExcerpt": true
							}
						},
						{
							"key": "showReadMore",
							"type": "toggle",
							"label": __( "Read more link", 'bright-addons-blocks-library' )
						},
						{
							"key": "readMoreText",
							"type": "text",
							"label": __( "Read more text", 'bright-addons-blocks-library' ),
							"show": {
								"showReadMore": true
							}
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Carousel", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "perView",
							"type": "range",
							"label": __( "Items per view (desktop)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 6
						},
						{
							"key": "perViewTablet",
							"type": "range",
							"label": __( "Items per view (tablet)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 4
						},
						{
							"key": "perViewMobile",
							"type": "range",
							"label": __( "Items per view (phone)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 2
						},
						{
							"key": "showArrows",
							"type": "toggle",
							"label": __( "Arrows", 'bright-addons-blocks-library' )
						},
						{
							"key": "showDots",
							"type": "toggle",
							"label": __( "Dots", 'bright-addons-blocks-library' )
						},
						{
							"key": "loop",
							"type": "toggle",
							"label": __( "Go back to the start after the last item", 'bright-addons-blocks-library' )
						},
						{
							"key": "autoplay",
							"type": "toggle",
							"label": __( "Autoplay", 'bright-addons-blocks-library' )
						},
						{
							"key": "interval",
							"type": "range",
							"label": __( "Autoplay delay (ms)", 'bright-addons-blocks-library' ),
							"min": 2000,
							"max": 15000,
							"step": 500,
							"show": {
								"autoplay": true
							}
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/post-info": {
			"panels": [
				{
					"title": __( "Details", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "notice",
							"type": "notice",
							"label": __( "Shows the details of the post this block is in. The editor preview uses your latest post when there is none.", 'bright-addons-blocks-library' )
						},
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Details", 'bright-addons-blocks-library' ),
							"itemLabel": "type",
							"newItem": {
								"type": "date",
								"before": "",
								"icon": "calendar",
								"dateFormat": "",
								"timeFormat": "",
								"taxonomy": "category",
								"termLimit": 3,
								"avatar": false,
								"link": true,
								"customText": "",
								"customUrl": ""
							},
							"fields": [
								{
									"key": "type",
									"type": "select",
									"label": __( "Show", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "author",
											"label": __( "Author", 'bright-addons-blocks-library' )
										},
										{
											"value": "date",
											"label": __( "Published date", 'bright-addons-blocks-library' )
										},
										{
											"value": "updated",
											"label": __( "Updated date", 'bright-addons-blocks-library' )
										},
										{
											"value": "time",
											"label": __( "Published time", 'bright-addons-blocks-library' )
										},
										{
											"value": "reading",
											"label": __( "Reading time", 'bright-addons-blocks-library' )
										},
										{
											"value": "terms",
											"label": __( "Categories (or other taxonomy)", 'bright-addons-blocks-library' )
										},
										{
											"value": "tags",
											"label": __( "Tags", 'bright-addons-blocks-library' )
										},
										{
											"value": "comments",
											"label": __( "Comments", 'bright-addons-blocks-library' )
										},
										{
											"value": "custom",
											"label": __( "Custom text", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "before",
									"type": "text",
									"label": __( "Text before", 'bright-addons-blocks-library' ),
									"help": __( "For example \"By\" or \"Updated\".", 'bright-addons-blocks-library' )
								},
								{
									"key": "customText",
									"type": "text",
									"label": __( "Text", 'bright-addons-blocks-library' ),
									"show": {
										"type": "custom"
									}
								},
								{
									"key": "customUrl",
									"type": "url",
									"label": __( "Link (optional)", 'bright-addons-blocks-library' ),
									"show": {
										"type": "custom"
									}
								},
								{
									"key": "dateFormat",
									"type": "select",
									"label": __( "Date format", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "",
											"label": __( "Site setting", 'bright-addons-blocks-library' )
										},
										{
											"value": "F j, Y",
											"label": __( "January 1, 2026", 'bright-addons-blocks-library' )
										},
										{
											"value": "j F Y",
											"label": __( "1 January 2026", 'bright-addons-blocks-library' )
										},
										{
											"value": "Y-m-d",
											"label": __( "2026-01-01", 'bright-addons-blocks-library' )
										},
										{
											"value": "m/d/Y",
											"label": __( "01/01/2026", 'bright-addons-blocks-library' )
										},
										{
											"value": "d/m/Y",
											"label": __( "01/01/2026 (day first)", 'bright-addons-blocks-library' )
										},
										{
											"value": "ago",
											"label": __( "Time ago (3 days ago)", 'bright-addons-blocks-library' )
										}
									],
									"show": {
										"type": [
											"date",
											"updated"
										]
									}
								},
								{
									"key": "timeFormat",
									"type": "select",
									"label": __( "Time format", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "",
											"label": __( "Site setting", 'bright-addons-blocks-library' )
										},
										{
											"value": "g:i a",
											"label": __( "4:30 pm", 'bright-addons-blocks-library' )
										},
										{
											"value": "H:i",
											"label": __( "16:30", 'bright-addons-blocks-library' )
										}
									],
									"show": {
										"type": "time"
									}
								},
								{
									"key": "taxonomy",
									"type": "source",
									"label": __( "Taxonomy", 'bright-addons-blocks-library' ),
									"source": "postInfoTaxonomies",
									"placeholder": __( "Category", 'bright-addons-blocks-library' ),
									"show": {
										"type": "terms"
									}
								},
								{
									"key": "termLimit",
									"type": "range",
									"label": __( "Show at most", 'bright-addons-blocks-library' ),
									"min": 1,
									"max": 10,
									"show": {
										"type": [
											"terms",
											"tags"
										]
									}
								},
								{
									"key": "avatar",
									"type": "toggle",
									"label": __( "Author picture", 'bright-addons-blocks-library' ),
									"show": {
										"type": "author"
									}
								},
								{
									"key": "link",
									"type": "toggle",
									"label": __( "Link it", 'bright-addons-blocks-library' ),
									"help": __( "Author to the author page, date to the day archive, terms to their archive, comments to the comment section.", 'bright-addons-blocks-library' ),
									"show": {
										"type": [
											"author",
											"date",
											"terms",
											"tags",
											"comments"
										]
									}
								},
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' ),
									"allowEmpty": true
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "buttons",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "inline",
									"label": __( "In a row", 'bright-addons-blocks-library' )
								},
								{
									"value": "stacked",
									"label": __( "Stacked", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "separator",
							"type": "buttons",
							"label": __( "Separator", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								},
								{
									"value": "dot",
									"label": __( "·", 'bright-addons-blocks-library' )
								},
								{
									"value": "slash",
									"label": __( "/", 'bright-addons-blocks-library' )
								},
								{
									"value": "pipe",
									"label": __( "|", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"layout": "inline"
							}
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "textSize",
							"type": "range",
							"label": __( "Text size (px)", 'bright-addons-blocks-library' ),
							"min": 12,
							"max": 22
						},
						{
							"key": "wpm",
							"type": "range",
							"label": __( "Reading speed (words per minute)", 'bright-addons-blocks-library' ),
							"min": 100,
							"max": 400,
							"step": 10
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bodyColor",
							"type": "color",
							"label": __( "Text", 'bright-addons-blocks-library' )
						},
						{
							"key": "linkColor",
							"type": "color",
							"label": __( "Links", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icons", 'bright-addons-blocks-library' )
						},
						{
							"key": "sepColor",
							"type": "color",
							"label": __( "Separator", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/qr-code": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "content",
							"type": "select",
							"label": __( "The code opens", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "url",
									"label": __( "A web address", 'bright-addons-blocks-library' )
								},
								{
									"value": "current",
									"label": __( "This page", 'bright-addons-blocks-library' )
								},
								{
									"value": "text",
									"label": __( "Plain text", 'bright-addons-blocks-library' )
								},
								{
									"value": "email",
									"label": __( "An email", 'bright-addons-blocks-library' )
								},
								{
									"value": "phone",
									"label": __( "A phone call", 'bright-addons-blocks-library' )
								},
								{
									"value": "sms",
									"label": __( "A text message", 'bright-addons-blocks-library' )
								},
								{
									"value": "wifi",
									"label": __( "Wi-Fi login", 'bright-addons-blocks-library' )
								},
								{
									"value": "vcard",
									"label": __( "Contact card", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "url",
							"type": "url",
							"label": __( "Web address", 'bright-addons-blocks-library' ),
							"show": {
								"content": "url"
							}
						},
						{
							"key": "text",
							"type": "textarea",
							"label": __( "Text", 'bright-addons-blocks-library' ),
							"help": __( "Keep it short: long text makes a dense code that is hard to scan.", 'bright-addons-blocks-library' ),
							"show": {
								"content": "text"
							}
						},
						{
							"key": "email",
							"type": "text",
							"label": __( "Email address", 'bright-addons-blocks-library' ),
							"show": {
								"content": "email"
							}
						},
						{
							"key": "subject",
							"type": "text",
							"label": __( "Subject", 'bright-addons-blocks-library' ),
							"show": {
								"content": "email"
							}
						},
						{
							"key": "phone",
							"type": "text",
							"label": __( "Phone number", 'bright-addons-blocks-library' ),
							"show": {
								"content": [
									"phone",
									"sms"
								]
							}
						},
						{
							"key": "message",
							"type": "textarea",
							"label": __( "Message", 'bright-addons-blocks-library' ),
							"show": {
								"content": [
									"email",
									"sms"
								]
							}
						},
						{
							"key": "ssid",
							"type": "text",
							"label": __( "Network name", 'bright-addons-blocks-library' ),
							"show": {
								"content": "wifi"
							}
						},
						{
							"key": "security",
							"type": "select",
							"label": __( "Security", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "WPA",
									"label": __( "WPA / WPA2 / WPA3", 'bright-addons-blocks-library' )
								},
								{
									"value": "WEP",
									"label": __( "WEP", 'bright-addons-blocks-library' )
								},
								{
									"value": "nopass",
									"label": __( "No password", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"content": "wifi"
							}
						},
						{
							"key": "password",
							"type": "text",
							"label": __( "Password", 'bright-addons-blocks-library' ),
							"help": __( "Anyone who can see this page can read the password. Use it for guest networks only.", 'bright-addons-blocks-library' ),
							"show": {
								"content": "wifi"
							}
						},
						{
							"key": "vcName",
							"type": "text",
							"label": __( "Full name", 'bright-addons-blocks-library' ),
							"show": {
								"content": "vcard"
							}
						},
						{
							"key": "vcOrg",
							"type": "text",
							"label": __( "Company", 'bright-addons-blocks-library' ),
							"show": {
								"content": "vcard"
							}
						},
						{
							"key": "vcTitle",
							"type": "text",
							"label": __( "Job title", 'bright-addons-blocks-library' ),
							"show": {
								"content": "vcard"
							}
						},
						{
							"key": "vcPhone",
							"type": "text",
							"label": __( "Phone", 'bright-addons-blocks-library' ),
							"show": {
								"content": "vcard"
							}
						},
						{
							"key": "vcEmail",
							"type": "text",
							"label": __( "Email", 'bright-addons-blocks-library' ),
							"show": {
								"content": "vcard"
							}
						},
						{
							"key": "vcUrl",
							"type": "url",
							"label": __( "Website", 'bright-addons-blocks-library' ),
							"show": {
								"content": "vcard"
							}
						},
						{
							"key": "vcAddress",
							"type": "text",
							"label": __( "Address", 'bright-addons-blocks-library' ),
							"show": {
								"content": "vcard"
							}
						},
						{
							"key": "caption",
							"type": "text",
							"label": __( "Caption", 'bright-addons-blocks-library' )
						},
						{
							"key": "label",
							"type": "text",
							"label": __( "Description for screen readers", 'bright-addons-blocks-library' ),
							"help": __( "For example \"QR code that opens our website\".", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Download button", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "download",
							"type": "toggle",
							"label": __( "Show a download button", 'bright-addons-blocks-library' )
						},
						{
							"key": "downloadText",
							"type": "text",
							"label": __( "Button text", 'bright-addons-blocks-library' ),
							"show": {
								"download": true
							}
						},
						{
							"key": "downloadFormat",
							"type": "buttons",
							"label": __( "File type", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "png",
									"label": __( "PNG", 'bright-addons-blocks-library' )
								},
								{
									"value": "svg",
									"label": __( "SVG", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"download": true
							}
						}
					]
				},
				{
					"title": __( "Look", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "dots",
							"type": "select",
							"label": __( "Dots", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "square",
									"label": __( "Squares", 'bright-addons-blocks-library' )
								},
								{
									"value": "rounded",
									"label": __( "Rounded", 'bright-addons-blocks-library' )
								},
								{
									"value": "dots",
									"label": __( "Circles", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "eyes",
							"type": "select",
							"label": __( "Corner squares", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "square",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "rounded",
									"label": __( "Rounded", 'bright-addons-blocks-library' )
								},
								{
									"value": "circle",
									"label": __( "Circle", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "logo",
							"type": "media",
							"label": __( "Logo in the middle (optional)", 'bright-addons-blocks-library' )
						},
						{
							"key": "logoSize",
							"type": "range",
							"label": __( "Logo size (%)", 'bright-addons-blocks-library' ),
							"min": 10,
							"max": 28
						},
						{
							"key": "level",
							"type": "select",
							"label": __( "Error correction", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "L",
									"label": __( "Low (smallest code)", 'bright-addons-blocks-library' )
								},
								{
									"value": "M",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "Q",
									"label": __( "High", 'bright-addons-blocks-library' )
								},
								{
									"value": "H",
									"label": __( "Highest", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "Codes with a logo always use Highest, so they still scan.", 'bright-addons-blocks-library' )
						},
						{
							"key": "margin",
							"type": "range",
							"label": __( "Quiet border (dots)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 8
						},
						{
							"key": "size",
							"type": "range",
							"label": __( "Size (px)", 'bright-addons-blocks-library' ),
							"min": 80,
							"max": 800,
							"step": 10
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "frame",
							"type": "toggle",
							"label": __( "Card around the code", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "dark",
							"type": "color",
							"label": __( "Code", 'bright-addons-blocks-library' )
						},
						{
							"key": "eyeColor",
							"type": "color",
							"label": __( "Corner squares", 'bright-addons-blocks-library' )
						},
						{
							"key": "light",
							"type": "color",
							"label": __( "Code background", 'bright-addons-blocks-library' )
						},
						{
							"key": "captionColor",
							"type": "color",
							"label": __( "Caption", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Button", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/recent-posts": {
			"panels": [
				{
					"title": __( "Posts", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "postType",
							"type": "source",
							"label": __( "Post type", 'bright-addons-blocks-library' ),
							"source": "postTypes",
							"placeholder": __( "Posts", 'bright-addons-blocks-library' )
						},
						{
							"key": "categories",
							"type": "multicheck",
							"label": __( "Categories", 'bright-addons-blocks-library' ),
							"source": "postCategories",
							"help": __( "Leave empty to show all categories.", 'bright-addons-blocks-library' ),
							"show": {
								"postType": "post"
							}
						},
						{
							"key": "count",
							"type": "range",
							"label": __( "Number of posts", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 20
						},
						{
							"key": "orderBy",
							"type": "select",
							"label": __( "Order", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "date",
									"label": __( "Newest first", 'bright-addons-blocks-library' )
								},
								{
									"value": "modified",
									"label": __( "Recently updated", 'bright-addons-blocks-library' )
								},
								{
									"value": "comment_count",
									"label": __( "Most comments", 'bright-addons-blocks-library' )
								},
								{
									"value": "title",
									"label": __( "Title A–Z", 'bright-addons-blocks-library' )
								},
								{
									"value": "rand",
									"label": __( "Random", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "offset",
							"type": "range",
							"label": __( "Skip posts", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 20
						},
						{
							"key": "excludeCurrent",
							"type": "toggle",
							"label": __( "Leave out the current post", 'bright-addons-blocks-library' )
						},
						{
							"key": "emptyText",
							"type": "text",
							"label": __( "Text when there are no posts", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "variant",
							"type": "select",
							"label": __( "Style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "thumb-left",
									"label": __( "Image on the left", 'bright-addons-blocks-library' )
								},
								{
									"value": "thumb-right",
									"label": __( "Image on the right", 'bright-addons-blocks-library' )
								},
								{
									"value": "numbered",
									"label": __( "Numbered list", 'bright-addons-blocks-library' )
								},
								{
									"value": "plain",
									"label": __( "Titles only", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "columns",
							"type": "range",
							"label": __( "Columns", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 3
						},
						{
							"key": "thumbShape",
							"type": "buttons",
							"label": __( "Image shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "rounded",
									"label": __( "Rounded", 'bright-addons-blocks-library' )
								},
								{
									"value": "square",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "circle",
									"label": __( "Circle", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"variant": [
									"thumb-left",
									"thumb-right"
								]
							}
						},
						{
							"key": "thumbSize",
							"type": "range",
							"label": __( "Image size (px)", 'bright-addons-blocks-library' ),
							"min": 40,
							"max": 140,
							"show": {
								"variant": [
									"thumb-left",
									"thumb-right"
								]
							}
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "titleLines",
							"type": "range",
							"label": __( "Title lines (0 = no limit)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 4
						},
						{
							"key": "meta",
							"type": "multicheck",
							"label": __( "Details", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "date",
									"label": __( "Date", 'bright-addons-blocks-library' )
								},
								{
									"value": "category",
									"label": __( "Category", 'bright-addons-blocks-library' )
								},
								{
									"value": "author",
									"label": __( "Author", 'bright-addons-blocks-library' )
								},
								{
									"value": "comments",
									"label": __( "Comments", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "dateFormat",
							"type": "buttons",
							"label": __( "Date format", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "site",
									"label": __( "Site setting", 'bright-addons-blocks-library' )
								},
								{
									"value": "relative",
									"label": __( "3 days ago", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "dividers",
							"type": "toggle",
							"label": __( "Lines between posts", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "metaColor",
							"type": "color",
							"label": __( "Details", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "lineColor",
							"type": "color",
							"label": __( "Lines", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/recipe-card": {
			"panels": [
				{
					"title": __( "Recipe", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "title",
							"type": "text",
							"label": __( "Recipe name", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Name tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "description",
							"type": "textarea",
							"label": __( "Short description", 'bright-addons-blocks-library' ),
							"rows": 3
						},
						{
							"key": "image",
							"type": "media",
							"label": __( "Image", 'bright-addons-blocks-library' )
						},
						{
							"key": "imagePosition",
							"type": "buttons",
							"label": __( "Image position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "top",
									"label": __( "Above", 'bright-addons-blocks-library' )
								},
								{
									"value": "side",
									"label": __( "Beside the name", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "author",
							"type": "text",
							"label": __( "Author", 'bright-addons-blocks-library' ),
							"help": __( "Leave empty to use the post author.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Times and servings", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "prepTime",
							"type": "number",
							"label": __( "Prep time (minutes)", 'bright-addons-blocks-library' )
						},
						{
							"key": "cookTime",
							"type": "number",
							"label": __( "Cook time (minutes)", 'bright-addons-blocks-library' )
						},
						{
							"key": "restTime",
							"type": "number",
							"label": __( "Extra time (minutes)", 'bright-addons-blocks-library' )
						},
						{
							"key": "restLabel",
							"type": "text",
							"label": __( "Extra time label", 'bright-addons-blocks-library' ),
							"help": __( "For example Resting, Chilling or Rising. The total adds all three.", 'bright-addons-blocks-library' )
						},
						{
							"key": "servings",
							"type": "text",
							"label": __( "Servings", 'bright-addons-blocks-library' )
						},
						{
							"key": "calories",
							"type": "number",
							"label": __( "Calories per serving", 'bright-addons-blocks-library' ),
							"help": __( "0 hides it.", 'bright-addons-blocks-library' )
						},
						{
							"key": "course",
							"type": "text",
							"label": __( "Course", 'bright-addons-blocks-library' )
						},
						{
							"key": "cuisine",
							"type": "text",
							"label": __( "Cuisine", 'bright-addons-blocks-library' )
						},
						{
							"key": "difficulty",
							"type": "select",
							"label": __( "Difficulty", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "",
									"label": __( "Do not show", 'bright-addons-blocks-library' )
								},
								{
									"value": "easy",
									"label": __( "Easy", 'bright-addons-blocks-library' )
								},
								{
									"value": "medium",
									"label": __( "Medium", 'bright-addons-blocks-library' )
								},
								{
									"value": "hard",
									"label": __( "Hard", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "keywords",
							"type": "text",
							"label": __( "Keywords", 'bright-addons-blocks-library' ),
							"help": __( "Separated by commas. Used in the schema only.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Ingredients", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "ingredientsTitle",
							"type": "text",
							"label": __( "Heading", 'bright-addons-blocks-library' )
						},
						{
							"key": "ingredients",
							"type": "repeater",
							"label": __( "Ingredients", 'bright-addons-blocks-library' ),
							"itemLabel": "text",
							"newItem": {
								"text": "New ingredient",
								"isGroup": false
							},
							"fields": [
								{
									"key": "text",
									"type": "text",
									"label": __( "Ingredient", 'bright-addons-blocks-library' )
								},
								{
									"key": "isGroup",
									"type": "toggle",
									"label": __( "Group heading", 'bright-addons-blocks-library' ),
									"help": __( "A small heading such as \"For the topping\".", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "tick",
							"type": "toggle",
							"label": __( "Tick off while cooking", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Steps and notes", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "stepsTitle",
							"type": "text",
							"label": __( "Heading", 'bright-addons-blocks-library' )
						},
						{
							"key": "steps",
							"type": "repeater",
							"label": __( "Steps", 'bright-addons-blocks-library' ),
							"itemLabel": "text",
							"newItem": {
								"name": "",
								"text": "Describe this step.",
								"image": {}
							},
							"fields": [
								{
									"key": "name",
									"type": "text",
									"label": __( "Step title (optional)", 'bright-addons-blocks-library' )
								},
								{
									"key": "text",
									"type": "textarea",
									"label": __( "Step", 'bright-addons-blocks-library' ),
									"rows": 3
								},
								{
									"key": "image",
									"type": "media",
									"label": __( "Step photo (optional)", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "notesTitle",
							"type": "text",
							"label": __( "Notes heading", 'bright-addons-blocks-library' )
						},
						{
							"key": "notes",
							"type": "textarea",
							"label": __( "Notes", 'bright-addons-blocks-library' ),
							"rows": 4,
							"help": __( "Simple HTML such as <strong> and links is allowed.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Print, labels and schema", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "print",
							"type": "toggle",
							"label": __( "Print button", 'bright-addons-blocks-library' )
						},
						{
							"key": "printText",
							"type": "text",
							"label": __( "Print button text", 'bright-addons-blocks-library' ),
							"show": {
								"print": true
							}
						},
						{
							"key": "labelPrep",
							"type": "text",
							"label": __( "Label: prep", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelCook",
							"type": "text",
							"label": __( "Label: cook", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelTotal",
							"type": "text",
							"label": __( "Label: total", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelServings",
							"type": "text",
							"label": __( "Label: servings", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelCalories",
							"type": "text",
							"label": __( "Label: calories", 'bright-addons-blocks-library' )
						},
						{
							"key": "schema",
							"type": "toggle",
							"label": __( "Add Recipe schema (JSON-LD)", 'bright-addons-blocks-library' ),
							"help": __( "Search engines need a photo: the recipe image, else the featured image, else the site logo. Use it once per recipe.", 'bright-addons-blocks-library' )
						},
						{
							"key": "videoUrl",
							"type": "url",
							"label": __( "Recipe video link (optional)", 'bright-addons-blocks-library' ),
							"show": {
								"schema": true
							}
						},
						{
							"key": "ratingValue",
							"type": "number",
							"label": __( "Average rating 1–5 (optional)", 'bright-addons-blocks-library' ),
							"help": __( "Only ratings real visitors gave. Both rating fields are needed.", 'bright-addons-blocks-library' ),
							"show": {
								"schema": true
							}
						},
						{
							"key": "ratingCount",
							"type": "number",
							"label": __( "Number of ratings (optional)", 'bright-addons-blocks-library' ),
							"show": {
								"schema": true
							}
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "accent",
							"type": "color",
							"label": __( "Accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "metaBg",
							"type": "color",
							"label": __( "Times background", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/simple-table": {
			"panels": [
				{
					"title": __( "Columns", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "columns",
							"type": "repeater",
							"label": __( "Columns", 'bright-addons-blocks-library' ),
							"itemLabel": "label",
							"newItem": {
								"label": __( "Column", 'bright-addons-blocks-library' ),
								"align": "left",
								"width": ""
							},
							"fields": [
								{
									"key": "label",
									"type": "text",
									"label": __( "Column title", 'bright-addons-blocks-library' )
								},
								{
									"key": "align",
									"type": "buttons",
									"label": __( "Alignment", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "left",
											"label": __( "Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "center",
											"label": __( "Center", 'bright-addons-blocks-library' )
										},
										{
											"value": "right",
											"label": __( "Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "width",
									"type": "text",
									"label": __( "Width", 'bright-addons-blocks-library' ),
									"help": __( "auto, 30% or 160px. Leave empty for automatic.", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Rows", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "rows",
							"type": "code",
							"label": __( "Rows", 'bright-addons-blocks-library' ),
							"rows": 8,
							"help": __( "One row per line. Separate cells with |. Bold, italic and links are allowed.", 'bright-addons-blocks-library' )
						},
						{
							"key": "caption",
							"type": "text",
							"label": __( "Caption", 'bright-addons-blocks-library' ),
							"help": __( "Optional short description shown above the table.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "header",
							"type": "toggle",
							"label": __( "Header row", 'bright-addons-blocks-library' )
						},
						{
							"key": "firstCol",
							"type": "toggle",
							"label": __( "First column as row titles", 'bright-addons-blocks-library' )
						},
						{
							"key": "striped",
							"type": "toggle",
							"label": __( "Striped rows", 'bright-addons-blocks-library' )
						},
						{
							"key": "hover",
							"type": "toggle",
							"label": __( "Highlight row on hover", 'bright-addons-blocks-library' )
						},
						{
							"key": "borders",
							"type": "buttons",
							"label": __( "Lines", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "rows",
									"label": __( "Rows", 'bright-addons-blocks-library' )
								},
								{
									"value": "all",
									"label": __( "All cells", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "None", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "phones",
							"type": "buttons",
							"label": __( "On phones", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "stack",
									"label": __( "Stack as cards", 'bright-addons-blocks-library' )
								},
								{
									"value": "scroll",
									"label": __( "Scroll sideways", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 30
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "headBg",
							"type": "color",
							"label": __( "Header background", 'bright-addons-blocks-library' )
						},
						{
							"key": "headText",
							"type": "color",
							"label": __( "Header text", 'bright-addons-blocks-library' )
						},
						{
							"key": "cellBg",
							"type": "color",
							"label": __( "Cell background", 'bright-addons-blocks-library' )
						},
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Cell text", 'bright-addons-blocks-library' )
						},
						{
							"key": "lineColor",
							"type": "color",
							"label": __( "Lines", 'bright-addons-blocks-library' )
						},
						{
							"key": "stripeColor",
							"type": "color",
							"label": __( "Stripes", 'bright-addons-blocks-library' )
						},
						{
							"key": "hoverColor",
							"type": "color",
							"label": __( "Row hover", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/site-logo": {
			"panels": [
				{
					"title": __( "Logo", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "source",
							"type": "select",
							"label": __( "Logo", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "site",
									"label": __( "Site logo (Site Identity)", 'bright-addons-blocks-library' )
								},
								{
									"value": "custom",
									"label": __( "Choose an image", 'bright-addons-blocks-library' )
								}
							],
							"help": __( "The site logo changes everywhere when you change it in WordPress.", 'bright-addons-blocks-library' )
						},
						{
							"key": "image",
							"type": "media",
							"label": __( "Image", 'bright-addons-blocks-library' ),
							"show": {
								"source": "custom"
							}
						},
						{
							"key": "fallback",
							"type": "select",
							"label": __( "When there is no logo", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "title",
									"label": __( "Show the site title", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "Show nothing", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "showTagline",
							"type": "toggle",
							"label": __( "Show tagline", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Link", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "linkTo",
							"type": "select",
							"label": __( "Link", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "home",
									"label": __( "Home page", 'bright-addons-blocks-library' )
								},
								{
									"value": "custom",
									"label": __( "Custom address", 'bright-addons-blocks-library' )
								},
								{
									"value": "none",
									"label": __( "No link", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "linkUrl",
							"type": "url",
							"label": __( "Address", 'bright-addons-blocks-library' ),
							"show": {
								"linkTo": "custom"
							}
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open in a new tab", 'bright-addons-blocks-library' ),
							"show": {
								"linkTo": "custom"
							}
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "width",
							"type": "range",
							"label": __( "Width (px)", 'bright-addons-blocks-library' ),
							"min": 20,
							"max": 600
						},
						{
							"key": "maxHeight",
							"type": "range",
							"label": __( "Max height (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 300,
							"help": __( "0 means no limit.", 'bright-addons-blocks-library' )
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Site title", 'bright-addons-blocks-library' )
						},
						{
							"key": "taglineColor",
							"type": "color",
							"label": __( "Tagline", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/social-icons": {
			"panels": [
				{
					"title": __( "Icons", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "mode",
							"type": "select",
							"label": __( "Mode", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "profile",
									"label": __( "Link to my profiles", 'bright-addons-blocks-library' )
								},
								{
									"value": "share",
									"label": __( "Share this page", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "shareNote",
							"type": "notice",
							"label": __( "Share mode supports Facebook, X, LinkedIn, Pinterest, WhatsApp, Telegram, Reddit, Threads and Email. Other networks are skipped.", 'bright-addons-blocks-library' ),
							"show": {
								"mode": "share"
							}
						},
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Items", 'bright-addons-blocks-library' ),
							"itemLabel": "network",
							"newItem": {
								"network": "youtube",
								"url": "#",
								"label": __( "", 'bright-addons-blocks-library' ),
								"color": ""
							},
							"fields": [
								{
									"key": "network",
									"type": "select",
									"label": __( "Network", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "facebook",
											"label": __( "Facebook", 'bright-addons-blocks-library' )
										},
										{
											"value": "x",
											"label": __( "X", 'bright-addons-blocks-library' )
										},
										{
											"value": "linkedin",
											"label": __( "LinkedIn", 'bright-addons-blocks-library' )
										},
										{
											"value": "instagram",
											"label": __( "Instagram", 'bright-addons-blocks-library' )
										},
										{
											"value": "youtube",
											"label": __( "YouTube", 'bright-addons-blocks-library' )
										},
										{
											"value": "tiktok",
											"label": __( "TikTok", 'bright-addons-blocks-library' )
										},
										{
											"value": "pinterest",
											"label": __( "Pinterest", 'bright-addons-blocks-library' )
										},
										{
											"value": "whatsapp",
											"label": __( "WhatsApp", 'bright-addons-blocks-library' )
										},
										{
											"value": "telegram",
											"label": __( "Telegram", 'bright-addons-blocks-library' )
										},
										{
											"value": "reddit",
											"label": __( "Reddit", 'bright-addons-blocks-library' )
										},
										{
											"value": "threads",
											"label": __( "Threads", 'bright-addons-blocks-library' )
										},
										{
											"value": "github",
											"label": __( "GitHub", 'bright-addons-blocks-library' )
										},
										{
											"value": "dribbble",
											"label": __( "Dribbble", 'bright-addons-blocks-library' )
										},
										{
											"value": "behance",
											"label": __( "Behance", 'bright-addons-blocks-library' )
										},
										{
											"value": "email",
											"label": __( "Email", 'bright-addons-blocks-library' )
										},
										{
											"value": "custom",
											"label": __( "Custom", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"key": "url",
									"type": "url",
									"label": __( "Profile link or email", 'bright-addons-blocks-library' ),
									"help": __( "Used in \"Link to my profiles\" mode.", 'bright-addons-blocks-library' )
								},
								{
									"key": "label",
									"type": "text",
									"label": __( "Label", 'bright-addons-blocks-library' ),
									"help": __( "Leave empty to use the network name.", 'bright-addons-blocks-library' )
								},
								{
									"key": "color",
									"type": "color",
									"label": __( "Custom color", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open profiles in a new tab", 'bright-addons-blocks-library' ),
							"show": {
								"mode": "profile"
							}
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "showLabel",
							"type": "toggle",
							"label": __( "Show labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "shape",
							"type": "buttons",
							"label": __( "Shape", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "circle",
									"label": __( "Circle", 'bright-addons-blocks-library' )
								},
								{
									"value": "rounded",
									"label": __( "Rounded", 'bright-addons-blocks-library' )
								},
								{
									"value": "square",
									"label": __( "Square", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "colorMode",
							"type": "select",
							"label": __( "Colors", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "brand",
									"label": __( "Official brand colors", 'bright-addons-blocks-library' )
								},
								{
									"value": "outline",
									"label": __( "Brand outline", 'bright-addons-blocks-library' )
								},
								{
									"value": "custom",
									"label": __( "Custom", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "direction",
							"type": "buttons",
							"label": __( "Direction", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "row",
									"label": __( "Horizontal", 'bright-addons-blocks-library' )
								},
								{
									"value": "column",
									"label": __( "Vertical", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "size",
							"type": "range",
							"label": __( "Size (px)", 'bright-addons-blocks-library' ),
							"min": 28,
							"max": 80
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Gap (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 40
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "colorNote",
							"type": "notice",
							"label": __( "These colors are used when Colors is set to Custom.", 'bright-addons-blocks-library' ),
							"show": {
								"colorMode": [
									"brand",
									"outline"
								]
							}
						},
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconBg",
							"type": "color",
							"label": __( "Background", 'bright-addons-blocks-library' )
						},
						{
							"key": "hoverColor",
							"type": "color",
							"label": __( "Icon on hover", 'bright-addons-blocks-library' )
						},
						{
							"key": "hoverBg",
							"type": "color",
							"label": __( "Background on hover", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/svg-draw": {
			"panels": [
				{
					"title": __( "Drawing", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "source",
							"type": "buttons",
							"label": __( "Source", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "library",
									"label": __( "Built-in", 'bright-addons-blocks-library' )
								},
								{
									"value": "file",
									"label": __( "SVG file", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "drawing",
							"type": "select",
							"label": __( "Drawing", 'bright-addons-blocks-library' ),
							"show": {
								"source": "library"
							},
							"options": [
								{
									"value": "check",
									"label": __( "Check in a circle", 'bright-addons-blocks-library' )
								},
								{
									"value": "star",
									"label": __( "Star", 'bright-addons-blocks-library' )
								},
								{
									"value": "heart",
									"label": __( "Heart", 'bright-addons-blocks-library' )
								},
								{
									"value": "bulb",
									"label": __( "Light bulb", 'bright-addons-blocks-library' )
								},
								{
									"value": "rocket",
									"label": __( "Rocket", 'bright-addons-blocks-library' )
								},
								{
									"value": "mail",
									"label": __( "Envelope", 'bright-addons-blocks-library' )
								},
								{
									"value": "chat",
									"label": __( "Chat bubble", 'bright-addons-blocks-library' )
								},
								{
									"value": "cart",
									"label": __( "Shopping cart", 'bright-addons-blocks-library' )
								},
								{
									"value": "house",
									"label": __( "House", 'bright-addons-blocks-library' )
								},
								{
									"value": "leaf",
									"label": __( "Leaf", 'bright-addons-blocks-library' )
								},
								{
									"value": "arrow",
									"label": __( "Curved arrow", 'bright-addons-blocks-library' )
								},
								{
									"value": "signature",
									"label": __( "Signature scribble", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Hand drawn underline", 'bright-addons-blocks-library' )
								},
								{
									"value": "circle",
									"label": __( "Hand drawn circle", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "file",
							"type": "file",
							"label": __( "SVG file", 'bright-addons-blocks-library' ),
							"allowedTypes": [
								"image/svg+xml"
							],
							"show": {
								"source": "file"
							},
							"help": __( "Works best with line drawings (strokes). Scripts, links, styles and images inside the file are removed. Your site must allow SVG uploads.", 'bright-addons-blocks-library' )
						},
						{
							"key": "label",
							"type": "text",
							"label": __( "Description for screen readers", 'bright-addons-blocks-library' ),
							"help": __( "Leave empty if the drawing is only decoration.", 'bright-addons-blocks-library' )
						},
						{
							"key": "width",
							"type": "range",
							"label": __( "Width (px)", 'bright-addons-blocks-library' ),
							"min": 20,
							"max": 1000,
							"step": 5
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "linkUrl",
							"type": "url",
							"label": __( "Link (optional)", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open the link in a new tab", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Animation", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "trigger",
							"type": "select",
							"label": __( "Start", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "view",
									"label": __( "When it scrolls into view", 'bright-addons-blocks-library' )
								},
								{
									"value": "load",
									"label": __( "When the page loads", 'bright-addons-blocks-library' )
								},
								{
									"value": "hover",
									"label": __( "Draw again on hover", 'bright-addons-blocks-library' )
								},
								{
									"value": "scroll",
									"label": __( "Follow the scroll", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "duration",
							"type": "range",
							"label": __( "Duration (seconds)", 'bright-addons-blocks-library' ),
							"min": 0.2,
							"max": 20,
							"step": 0.1,
							"show": {
								"trigger": [
									"view",
									"load",
									"hover"
								]
							}
						},
						{
							"key": "delay",
							"type": "range",
							"label": __( "Delay (seconds)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 10,
							"step": 0.1,
							"show": {
								"trigger": [
									"view",
									"load"
								]
							}
						},
						{
							"key": "order",
							"type": "buttons",
							"label": __( "Lines", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "sequence",
									"label": __( "One after another", 'bright-addons-blocks-library' )
								},
								{
									"value": "together",
									"label": __( "All at once", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "easing",
							"type": "select",
							"label": __( "Easing", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "ease-in-out",
									"label": __( "Smooth", 'bright-addons-blocks-library' )
								},
								{
									"value": "linear",
									"label": __( "Even speed", 'bright-addons-blocks-library' )
								},
								{
									"value": "ease-out",
									"label": __( "Fast start", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"trigger": [
									"view",
									"load",
									"hover"
								]
							}
						},
						{
							"key": "loop",
							"type": "toggle",
							"label": __( "Repeat", 'bright-addons-blocks-library' ),
							"show": {
								"trigger": [
									"view",
									"load"
								]
							}
						},
						{
							"key": "pause",
							"type": "range",
							"label": __( "Pause between repeats (seconds)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 20,
							"step": 0.5,
							"show": {
								"loop": true
							}
						},
						{
							"key": "fillAfter",
							"type": "toggle",
							"label": __( "Fill in after drawing", 'bright-addons-blocks-library' ),
							"help": __( "Fades in the fill color once the lines are done.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Lines", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "recolor",
							"type": "toggle",
							"label": __( "Use these line settings", 'bright-addons-blocks-library' ),
							"help": __( "Turn off to keep the colors and line widths of your own SVG file.", 'bright-addons-blocks-library' )
						},
						{
							"key": "strokeWidth",
							"type": "range",
							"label": __( "Line width", 'bright-addons-blocks-library' ),
							"min": 0.25,
							"max": 12,
							"step": 0.25,
							"show": {
								"recolor": true
							}
						},
						{
							"key": "linecap",
							"type": "buttons",
							"label": __( "Line ends", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "round",
									"label": __( "Round", 'bright-addons-blocks-library' )
								},
								{
									"value": "square",
									"label": __( "Square", 'bright-addons-blocks-library' )
								},
								{
									"value": "butt",
									"label": __( "Flat", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"recolor": true
							}
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "strokeColor",
							"type": "color",
							"label": __( "Lines", 'bright-addons-blocks-library' )
						},
						{
							"key": "fillColor",
							"type": "color",
							"label": __( "Fill", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/tag-icon-box": {
			"panels": [
				{
					"title": __( "Content", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "icon",
							"type": "icon",
							"label": __( "Icon", 'bright-addons-blocks-library' ),
							"allowEmpty": true
						},
						{
							"key": "title",
							"type": "text",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "description",
							"type": "textarea",
							"label": __( "Description", 'bright-addons-blocks-library' ),
							"rows": 3
						},
						{
							"key": "linkUrl",
							"type": "url",
							"label": __( "Box link", 'bright-addons-blocks-library' ),
							"help": __( "Optional. Makes the whole box clickable.", 'bright-addons-blocks-library' )
						},
						{
							"key": "newTab",
							"type": "toggle",
							"label": __( "Open in a new tab", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Tag", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "showTag",
							"type": "toggle",
							"label": __( "Show tag", 'bright-addons-blocks-library' )
						},
						{
							"key": "tagText",
							"type": "text",
							"label": __( "Tag text", 'bright-addons-blocks-library' ),
							"show": {
								"showTag": true
							}
						},
						{
							"key": "tagStyle",
							"type": "select",
							"label": __( "Tag style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "free",
									"label": __( "Free (green)", 'bright-addons-blocks-library' )
								},
								{
									"value": "pro",
									"label": __( "Pro (violet)", 'bright-addons-blocks-library' )
								},
								{
									"value": "new",
									"label": __( "New (pink)", 'bright-addons-blocks-library' )
								},
								{
									"value": "hot",
									"label": __( "Hot (amber)", 'bright-addons-blocks-library' )
								},
								{
									"value": "custom",
									"label": __( "Custom colors", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"showTag": true
							}
						},
						{
							"key": "tagPosition",
							"type": "select",
							"label": __( "Tag position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "after",
									"label": __( "After the title", 'bright-addons-blocks-library' )
								},
								{
									"value": "before",
									"label": __( "Before the title", 'bright-addons-blocks-library' )
								},
								{
									"value": "above",
									"label": __( "Above the title", 'bright-addons-blocks-library' )
								}
							],
							"show": {
								"showTag": true
							}
						},
						{
							"key": "tagUrl",
							"type": "url",
							"label": __( "Tag link (optional)", 'bright-addons-blocks-library' ),
							"help": __( "The tag gets its own link, separate from the box link.", 'bright-addons-blocks-library' ),
							"show": {
								"showTag": true
							}
						},
						{
							"key": "tagColor",
							"type": "color",
							"label": __( "Tag text", 'bright-addons-blocks-library' ),
							"show": {
								"showTag": true,
								"tagStyle": "custom"
							}
						},
						{
							"key": "tagBg",
							"type": "color",
							"label": __( "Tag background", 'bright-addons-blocks-library' ),
							"show": {
								"showTag": true,
								"tagStyle": "custom"
							}
						},
						{
							"key": "tagBorder",
							"type": "color",
							"label": __( "Tag border", 'bright-addons-blocks-library' ),
							"show": {
								"showTag": true,
								"tagStyle": "custom"
							}
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "iconPosition",
							"type": "buttons",
							"label": __( "Icon position", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "top",
									"label": __( "Top", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "contentAlign",
							"type": "buttons",
							"label": __( "Alignment", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card style", 'bright-addons-blocks-library' )
						},
						{
							"key": "hoverLift",
							"type": "toggle",
							"label": __( "Lift on hover", 'bright-addons-blocks-library' )
						},
						{
							"key": "maxLines",
							"type": "range",
							"label": __( "Description max lines", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 8,
							"help": __( "Cuts long text with \"…\". 0 shows all of it.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "iconColor",
							"type": "color",
							"label": __( "Icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "iconBg",
							"type": "color",
							"label": __( "Icon background", 'bright-addons-blocks-library' )
						},
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Box background", 'bright-addons-blocks-library' )
						},
						{
							"key": "titleColor",
							"type": "color",
							"label": __( "Title", 'bright-addons-blocks-library' )
						},
						{
							"key": "bodyColor",
							"type": "color",
							"label": __( "Description", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/timeline": {
			"panels": [
				{
					"title": __( "Items", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "items",
							"type": "repeater",
							"label": __( "Items", 'bright-addons-blocks-library' ),
							"itemLabel": "title",
							"newItem": {
								"date": "2026",
								"title": __( "New milestone", 'bright-addons-blocks-library' ),
								"content": "<p>What happened.</p>",
								"image": {},
								"icon": "star"
							},
							"fields": [
								{
									"key": "date",
									"type": "text",
									"label": __( "Date or label", 'bright-addons-blocks-library' )
								},
								{
									"key": "title",
									"type": "text",
									"label": __( "Title", 'bright-addons-blocks-library' )
								},
								{
									"key": "content",
									"type": "wysiwyg",
									"label": __( "Text", 'bright-addons-blocks-library' )
								},
								{
									"key": "image",
									"type": "media",
									"label": __( "Image (optional)", 'bright-addons-blocks-library' )
								},
								{
									"key": "icon",
									"type": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' ),
									"allowEmpty": true
								}
							]
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "layout",
							"type": "select",
							"label": __( "Layout", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "alternate",
									"label": __( "Vertical, alternating sides", 'bright-addons-blocks-library' )
								},
								{
									"value": "left",
									"label": __( "Vertical, line on the left", 'bright-addons-blocks-library' )
								},
								{
									"value": "carousel",
									"label": __( "Horizontal carousel", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "marker",
							"type": "buttons",
							"label": __( "Marker", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "icon",
									"label": __( "Icon", 'bright-addons-blocks-library' )
								},
								{
									"value": "number",
									"label": __( "Number", 'bright-addons-blocks-library' )
								},
								{
									"value": "dot",
									"label": __( "Dot", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "reveal",
							"type": "toggle",
							"label": __( "Reveal items while scrolling", 'bright-addons-blocks-library' ),
							"show": {
								"layout": [
									"alternate",
									"left"
								]
							}
						},
						{
							"key": "titleTag",
							"type": "select",
							"label": __( "Title tag", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "h1",
									"label": __( "H1", 'bright-addons-blocks-library' )
								},
								{
									"value": "h2",
									"label": __( "H2", 'bright-addons-blocks-library' )
								},
								{
									"value": "h3",
									"label": __( "H3", 'bright-addons-blocks-library' )
								},
								{
									"value": "h4",
									"label": __( "H4", 'bright-addons-blocks-library' )
								},
								{
									"value": "h5",
									"label": __( "H5", 'bright-addons-blocks-library' )
								},
								{
									"value": "h6",
									"label": __( "H6", 'bright-addons-blocks-library' )
								},
								{
									"value": "div",
									"label": __( "div", 'bright-addons-blocks-library' )
								},
								{
									"value": "p",
									"label": __( "p", 'bright-addons-blocks-library' )
								}
							]
						}
					]
				},
				{
					"title": __( "Carousel", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "perView",
							"type": "range",
							"label": __( "Items per view (desktop)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 6,
							"show": {
								"layout": "carousel"
							}
						},
						{
							"key": "perViewTablet",
							"type": "range",
							"label": __( "Items per view (tablet)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 4,
							"show": {
								"layout": "carousel"
							}
						},
						{
							"key": "perViewMobile",
							"type": "range",
							"label": __( "Items per view (phone)", 'bright-addons-blocks-library' ),
							"min": 1,
							"max": 2,
							"show": {
								"layout": "carousel"
							}
						},
						{
							"key": "showArrows",
							"type": "toggle",
							"label": __( "Arrows", 'bright-addons-blocks-library' ),
							"show": {
								"layout": "carousel"
							}
						},
						{
							"key": "showDots",
							"type": "toggle",
							"label": __( "Dots", 'bright-addons-blocks-library' ),
							"show": {
								"layout": "carousel"
							}
						},
						{
							"key": "loop",
							"type": "toggle",
							"label": __( "Go back to the start after the last item", 'bright-addons-blocks-library' ),
							"show": {
								"layout": "carousel"
							}
						},
						{
							"key": "autoplay",
							"type": "toggle",
							"label": __( "Autoplay", 'bright-addons-blocks-library' ),
							"show": {
								"layout": "carousel"
							}
						},
						{
							"key": "interval",
							"type": "range",
							"label": __( "Autoplay delay (ms)", 'bright-addons-blocks-library' ),
							"min": 2000,
							"max": 15000,
							"step": 500,
							"show": {
								"autoplay": true,
								"layout": "carousel"
							}
						}
					],
					"initialOpen": false
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "lineColor",
							"type": "color",
							"label": __( "Line", 'bright-addons-blocks-library' )
						},
						{
							"key": "markerBg",
							"type": "color",
							"label": __( "Marker", 'bright-addons-blocks-library' )
						},
						{
							"key": "markerColor",
							"type": "color",
							"label": __( "Marker icon", 'bright-addons-blocks-library' )
						},
						{
							"key": "cardBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "dateColor",
							"type": "color",
							"label": __( "Date", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		},
		"bright-addons/wpforms-styler": {
			"panels": [
				{
					"title": __( "Form", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "formId",
							"type": "source",
							"label": __( "Form", 'bright-addons-blocks-library' ),
							"source": "wpForms",
							"placeholder": __( "— Choose a form —", 'bright-addons-blocks-library' ),
							"empty": __( "No WPForms forms yet. Create a form in WPForms first, then choose it here.", 'bright-addons-blocks-library' )
						},
						{
							"key": "showTitle",
							"type": "toggle",
							"label": __( "Show form title", 'bright-addons-blocks-library' )
						},
						{
							"key": "showDescription",
							"type": "toggle",
							"label": __( "Show form description", 'bright-addons-blocks-library' )
						},
						{
							"key": "hideLabels",
							"type": "toggle",
							"label": __( "Hide field labels", 'bright-addons-blocks-library' ),
							"help": __( "Labels stay readable for screen readers. Add placeholders to your fields so visitors still know what to type.", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Layout", 'bright-addons-blocks-library' ),
					"controls": [
						{
							"key": "fieldStyle",
							"type": "buttons",
							"label": __( "Field style", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "outlined",
									"label": __( "Outlined", 'bright-addons-blocks-library' )
								},
								{
									"value": "filled",
									"label": __( "Filled", 'bright-addons-blocks-library' )
								},
								{
									"value": "underline",
									"label": __( "Underline", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "radius",
							"type": "range",
							"label": __( "Corner radius (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 30
						},
						{
							"key": "gap",
							"type": "range",
							"label": __( "Space between fields (px)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 60
						},
						{
							"key": "buttonAlign",
							"type": "buttons",
							"label": __( "Button", 'bright-addons-blocks-library' ),
							"options": [
								{
									"value": "left",
									"label": __( "Left", 'bright-addons-blocks-library' )
								},
								{
									"value": "center",
									"label": __( "Center", 'bright-addons-blocks-library' )
								},
								{
									"value": "right",
									"label": __( "Right", 'bright-addons-blocks-library' )
								},
								{
									"value": "full",
									"label": __( "Full", 'bright-addons-blocks-library' )
								}
							]
						},
						{
							"key": "boxed",
							"type": "toggle",
							"label": __( "Card around the form", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Colors", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "boxBg",
							"type": "color",
							"label": __( "Card background", 'bright-addons-blocks-library' )
						},
						{
							"key": "fieldBg",
							"type": "color",
							"label": __( "Field background", 'bright-addons-blocks-library' )
						},
						{
							"key": "borderColor",
							"type": "color",
							"label": __( "Field border", 'bright-addons-blocks-library' )
						},
						{
							"key": "accent",
							"type": "color",
							"label": __( "Focus and accent", 'bright-addons-blocks-library' )
						},
						{
							"key": "labelColor",
							"type": "color",
							"label": __( "Labels", 'bright-addons-blocks-library' )
						},
						{
							"key": "textColor",
							"type": "color",
							"label": __( "Field text", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonBg",
							"type": "color",
							"label": __( "Button background", 'bright-addons-blocks-library' )
						},
						{
							"key": "buttonText",
							"type": "color",
							"label": __( "Button text", 'bright-addons-blocks-library' )
						},
						{
							"key": "errorColor",
							"type": "color",
							"label": __( "Errors", 'bright-addons-blocks-library' )
						},
						{
							"key": "successColor",
							"type": "color",
							"label": __( "Success message", 'bright-addons-blocks-library' )
						}
					]
				},
				{
					"title": __( "Entrance animation", 'bright-addons-blocks-library' ),
					"initialOpen": false,
					"controls": [
						{
							"key": "bablAnim",
							"type": "select",
							"label": __( "Animation", 'bright-addons-blocks-library' ),
							"groups": [
								{
									"label": __( "None", 'bright-addons-blocks-library' ),
									"value": ""
								},
								{
									"label": __( "Fading", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "fade-in",
											"label": __( "Fade In", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-down",
											"label": __( "Fade In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-left",
											"label": __( "Fade In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-right",
											"label": __( "Fade In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "fade-in-up",
											"label": __( "Fade In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Zooming", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "zoom-in",
											"label": __( "Zoom In", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-down",
											"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-left",
											"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-right",
											"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-in-up",
											"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
										},
										{
											"value": "zoom-out",
											"label": __( "Zoom Out", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Bouncing", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce-in",
											"label": __( "Bounce In", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-down",
											"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-left",
											"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-right",
											"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "bounce-in-up",
											"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Sliding", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "slide-in-down",
											"label": __( "Slide In Down", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-left",
											"label": __( "Slide In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-right",
											"label": __( "Slide In Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "slide-in-up",
											"label": __( "Slide In Up", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Rotating", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "rotate-in",
											"label": __( "Rotate In", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-left",
											"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-down-right",
											"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-left",
											"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "rotate-in-up-right",
											"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "bounce",
											"label": __( "Bounce", 'bright-addons-blocks-library' )
										},
										{
											"value": "flash",
											"label": __( "Flash", 'bright-addons-blocks-library' )
										},
										{
											"value": "pulse",
											"label": __( "Pulse", 'bright-addons-blocks-library' )
										},
										{
											"value": "rubber-band",
											"label": __( "Rubber Band", 'bright-addons-blocks-library' )
										},
										{
											"value": "shake",
											"label": __( "Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "head-shake",
											"label": __( "Head Shake", 'bright-addons-blocks-library' )
										},
										{
											"value": "swing",
											"label": __( "Swing", 'bright-addons-blocks-library' )
										},
										{
											"value": "tada",
											"label": __( "Tada", 'bright-addons-blocks-library' )
										},
										{
											"value": "wobble",
											"label": __( "Wobble", 'bright-addons-blocks-library' )
										},
										{
											"value": "jello",
											"label": __( "Jello", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Light speed", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "light-speed-in-left",
											"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
										},
										{
											"value": "light-speed-in-right",
											"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
										}
									]
								},
								{
									"label": __( "Specials", 'bright-addons-blocks-library' ),
									"options": [
										{
											"value": "roll-in",
											"label": __( "Roll In", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-x",
											"label": __( "Flip In X", 'bright-addons-blocks-library' )
										},
										{
											"value": "flip-in-y",
											"label": __( "Flip In Y", 'bright-addons-blocks-library' )
										}
									]
								}
							],
							"help": __( "Plays once when the block scrolls into view. Visitors who prefer reduced motion see no animation.", 'bright-addons-blocks-library' )
						},
						{
							"key": "bablAnimDur",
							"type": "range",
							"label": __( "Duration (ms)", 'bright-addons-blocks-library' ),
							"min": 200,
							"max": 3000,
							"step": 50,
							"help": __( "Slow 2000 · Normal 1000 · Fast 750", 'bright-addons-blocks-library' ),
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						},
						{
							"key": "bablAnimDelay",
							"type": "range",
							"label": __( "Delay (ms)", 'bright-addons-blocks-library' ),
							"min": 0,
							"max": 3000,
							"step": 50,
							"show": {
								"bablAnim": [
									"fade-in",
									"fade-in-down",
									"fade-in-left",
									"fade-in-right",
									"fade-in-up",
									"zoom-in",
									"zoom-in-down",
									"zoom-in-left",
									"zoom-in-right",
									"zoom-in-up",
									"zoom-out",
									"bounce-in",
									"bounce-in-down",
									"bounce-in-left",
									"bounce-in-right",
									"bounce-in-up",
									"slide-in-down",
									"slide-in-left",
									"slide-in-right",
									"slide-in-up",
									"rotate-in",
									"rotate-in-down-left",
									"rotate-in-down-right",
									"rotate-in-up-left",
									"rotate-in-up-right",
									"bounce",
									"flash",
									"pulse",
									"rubber-band",
									"shake",
									"head-shake",
									"swing",
									"tada",
									"wobble",
									"jello",
									"light-speed-in-left",
									"light-speed-in-right",
									"roll-in",
									"flip-in-x",
									"flip-in-y"
								]
							}
						}
					]
				}
			]
		}
	};
	window.bablAnimations = [
		{
			"label": __( "None", 'bright-addons-blocks-library' ),
			"value": ""
		},
		{
			"label": __( "Fading", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "fade-in",
					"label": __( "Fade In", 'bright-addons-blocks-library' )
				},
				{
					"value": "fade-in-down",
					"label": __( "Fade In Down", 'bright-addons-blocks-library' )
				},
				{
					"value": "fade-in-left",
					"label": __( "Fade In Left", 'bright-addons-blocks-library' )
				},
				{
					"value": "fade-in-right",
					"label": __( "Fade In Right", 'bright-addons-blocks-library' )
				},
				{
					"value": "fade-in-up",
					"label": __( "Fade In Up", 'bright-addons-blocks-library' )
				}
			]
		},
		{
			"label": __( "Zooming", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "zoom-in",
					"label": __( "Zoom In", 'bright-addons-blocks-library' )
				},
				{
					"value": "zoom-in-down",
					"label": __( "Zoom In Down", 'bright-addons-blocks-library' )
				},
				{
					"value": "zoom-in-left",
					"label": __( "Zoom In Left", 'bright-addons-blocks-library' )
				},
				{
					"value": "zoom-in-right",
					"label": __( "Zoom In Right", 'bright-addons-blocks-library' )
				},
				{
					"value": "zoom-in-up",
					"label": __( "Zoom In Up", 'bright-addons-blocks-library' )
				},
				{
					"value": "zoom-out",
					"label": __( "Zoom Out", 'bright-addons-blocks-library' )
				}
			]
		},
		{
			"label": __( "Bouncing", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "bounce-in",
					"label": __( "Bounce In", 'bright-addons-blocks-library' )
				},
				{
					"value": "bounce-in-down",
					"label": __( "Bounce In Down", 'bright-addons-blocks-library' )
				},
				{
					"value": "bounce-in-left",
					"label": __( "Bounce In Left", 'bright-addons-blocks-library' )
				},
				{
					"value": "bounce-in-right",
					"label": __( "Bounce In Right", 'bright-addons-blocks-library' )
				},
				{
					"value": "bounce-in-up",
					"label": __( "Bounce In Up", 'bright-addons-blocks-library' )
				}
			]
		},
		{
			"label": __( "Sliding", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "slide-in-down",
					"label": __( "Slide In Down", 'bright-addons-blocks-library' )
				},
				{
					"value": "slide-in-left",
					"label": __( "Slide In Left", 'bright-addons-blocks-library' )
				},
				{
					"value": "slide-in-right",
					"label": __( "Slide In Right", 'bright-addons-blocks-library' )
				},
				{
					"value": "slide-in-up",
					"label": __( "Slide In Up", 'bright-addons-blocks-library' )
				}
			]
		},
		{
			"label": __( "Rotating", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "rotate-in",
					"label": __( "Rotate In", 'bright-addons-blocks-library' )
				},
				{
					"value": "rotate-in-down-left",
					"label": __( "Rotate In Down Left", 'bright-addons-blocks-library' )
				},
				{
					"value": "rotate-in-down-right",
					"label": __( "Rotate In Down Right", 'bright-addons-blocks-library' )
				},
				{
					"value": "rotate-in-up-left",
					"label": __( "Rotate In Up Left", 'bright-addons-blocks-library' )
				},
				{
					"value": "rotate-in-up-right",
					"label": __( "Rotate In Up Right", 'bright-addons-blocks-library' )
				}
			]
		},
		{
			"label": __( "Attention seekers", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "bounce",
					"label": __( "Bounce", 'bright-addons-blocks-library' )
				},
				{
					"value": "flash",
					"label": __( "Flash", 'bright-addons-blocks-library' )
				},
				{
					"value": "pulse",
					"label": __( "Pulse", 'bright-addons-blocks-library' )
				},
				{
					"value": "rubber-band",
					"label": __( "Rubber Band", 'bright-addons-blocks-library' )
				},
				{
					"value": "shake",
					"label": __( "Shake", 'bright-addons-blocks-library' )
				},
				{
					"value": "head-shake",
					"label": __( "Head Shake", 'bright-addons-blocks-library' )
				},
				{
					"value": "swing",
					"label": __( "Swing", 'bright-addons-blocks-library' )
				},
				{
					"value": "tada",
					"label": __( "Tada", 'bright-addons-blocks-library' )
				},
				{
					"value": "wobble",
					"label": __( "Wobble", 'bright-addons-blocks-library' )
				},
				{
					"value": "jello",
					"label": __( "Jello", 'bright-addons-blocks-library' )
				}
			]
		},
		{
			"label": __( "Light speed", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "light-speed-in-left",
					"label": __( "Light Speed In Left", 'bright-addons-blocks-library' )
				},
				{
					"value": "light-speed-in-right",
					"label": __( "Light Speed In Right", 'bright-addons-blocks-library' )
				}
			]
		},
		{
			"label": __( "Specials", 'bright-addons-blocks-library' ),
			"options": [
				{
					"value": "roll-in",
					"label": __( "Roll In", 'bright-addons-blocks-library' )
				},
				{
					"value": "flip-in-x",
					"label": __( "Flip In X", 'bright-addons-blocks-library' )
				},
				{
					"value": "flip-in-y",
					"label": __( "Flip In Y", 'bright-addons-blocks-library' )
				}
			]
		}
	];
}( window.wp ) );
