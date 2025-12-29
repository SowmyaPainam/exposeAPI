sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/SalesOrder1List",
	"project1/test/integration/pages/SalesOrder1ObjectPage"
], function (JourneyRunner, SalesOrder1List, SalesOrder1ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheSalesOrder1List: SalesOrder1List,
			onTheSalesOrder1ObjectPage: SalesOrder1ObjectPage
        },
        async: true
    });

    return runner;
});

