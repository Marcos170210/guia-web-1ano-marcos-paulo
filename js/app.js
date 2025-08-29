// Funções JS principais: menu hambúrguer, toggle de tema, skip link
(function(){
	const menuToggle = document.querySelector('.menu-toggle');
	const menu = document.getElementById('menu');
	const root = document.documentElement;

	function setMenuOpen(open){
		if(!menuToggle) return;
		menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		if(open) menu.classList.add('open'); else menu.classList.remove('open');
	}

	if(menuToggle){
		menuToggle.addEventListener('click', ()=>{
			const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
			setMenuOpen(!expanded);
		});
	}

	// Tema (claro/escuro)
	const themeKey = 'gw-theme';
	function applyTheme(theme){
		if(theme === 'dark') root.setAttribute('data-theme','dark'); else root.removeAttribute('data-theme');
		localStorage.setItem(themeKey, theme);
	}
	const saved = localStorage.getItem(themeKey) || 'light';
	applyTheme(saved);

	// Toggle via tecla T (acessório) - accessible alternative
	document.addEventListener('keydown', (e)=>{
		if(e.key === 't' && (e.altKey || e.ctrlKey)){
			const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
			applyTheme(current === 'dark' ? 'light' : 'dark');
		}
		// '/' para focar busca no futuro
		if(e.key === '/'){
			const q = document.querySelector('input[type=search]');
			if(q){ e.preventDefault(); q.focus(); }
		}
	});

	// Skip link focus main
	const skip = document.querySelector('.skip-link');
	if(skip){
		skip.addEventListener('click', (e)=>{
			e.preventDefault(); const main = document.getElementById('main'); if(main) main.focus();
		});
	}
})();
