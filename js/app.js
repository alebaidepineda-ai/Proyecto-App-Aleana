// Dom7
var $$ = Dom7;

// Init App
var app = new Framework7({
	root: '#app',
	id: 'com.aleana.app',
	name: 'Aleana',
	theme: 'md',

	panel: {
		swipe: 'left'
	},

	view: {
		pushState: true
	},

	routes: [
		{ path: '/home/', url: 'index.html' },
		{ path: '/menu/', url: 'menu.html' },
		{ path: '/ofertas/', url: 'ofertas.html' },
		{ path: '/nosotros/', url: 'nosotros.html' },
		{ path: '/contacto/', url: 'contacto.html' },
		{ path: '/cold/', url: 'cold coffe.html'},
		{ path: '/hot/', url: 'hot coffe.html'},
		{ path: '/dessert/', url: 'dessert.html'},
		{ path: '/configuracion/', url: 'configuracion.html'},
		{ path: '/login/', url: 'login.html'},
		{ path: '/registro/', url: 'registro.html'}
	],

	popup: {
		closeOnEscape: true
	},
	sheet: {
		closeOnEscape: true
	},
	popover: {
		closeOnEscape: true
	},
	actions: {
		closeOnEscape: true
	}
});

