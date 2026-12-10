/*
 * **************************************************************************************
 * Copyright (C) 2026 FoE-Helper team - All Rights Reserved
 * You may use, distribute and modify this code under the
 * terms of the AGPL license.
 *
 * See file LICENSE.md or go to
 * https://github.com/mainIine/foe-helfer-extension/blob/master/LICENSE.md
 * for full license details.
 *
 * **************************************************************************************
 */

let Languages = {
	PossibleLanguages: {
		'de': 'Deutsch' // TOOLBOX: German only
	},


	/**
	 * Browser language codes whose file in js/web/_i18n has another name.
	 */
	BrowserAliases: {
		'da': 'dk',
		'nb': 'nb_NO',
		'no': 'nb_NO'
	},


	/**
	 * Maps a browser language tag (e.g. "pt-BR", "nb-NO", "da") to the code of a language file.
	 *
	 * @param {string} tag BCP 47 language tag of the browser
	 * @returns {string} key of PossibleLanguages, 'en' if there is no matching file
	 */
	FromBrowser: (tag) => {
		const lower = String(tag || '').toLowerCase().replace(/_/g, '-'),
			base = lower.split('-')[0];

		return [lower, Languages.BrowserAliases[base] || base].find(code => code in Languages.PossibleLanguages) || 'de'; // TOOLBOX: the toolbox only ships German (upstream: 'en')
	},
};