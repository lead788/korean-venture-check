'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	checkVentureCompany: { path: "/rest/venture_biz_info", method: "POST" },
};

/** 벤처기업 확인 */
function checkVentureCompany(input, options) {
	return request(OPS.checkVentureCompany, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		checkVentureCompany: bind(checkVentureCompany),
	};
}

module.exports = checkVentureCompany;
module.exports.default = checkVentureCompany;
Object.assign(module.exports, { checkVentureCompany, createClient, ApickError });
