(function () {
    const nav = document.getElementById('vfMainNav');
    const menuToggle = document.querySelector('.vf-menu-toggle');
    if (!nav || !menuToggle) {
        return;
    }

    const body = document.body;
    const submenuItems = nav.querySelectorAll('.has-submenu');

    const closeSubmenus = (exception) => {
        submenuItems.forEach(subItem => {
            if (subItem !== exception) {
                subItem.classList.remove('is-open');
                const subToggle = subItem.querySelector('.vf-nav__toggle');
                if (subToggle) {
                    subToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    };

    const closeMenu = () => {
        nav.classList.remove('is-open');
        body.classList.remove('vf-nav-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        closeSubmenus();
    };

    const openMenu = () => {
        nav.classList.add('is-open');
        body.classList.add('vf-nav-open');
        menuToggle.setAttribute('aria-expanded', 'true');
    };

    menuToggle.addEventListener('click', () => {
        if (nav.classList.contains('is-open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    submenuItems.forEach(item => {
        const toggle = item.querySelector('.vf-nav__toggle');
        if (!toggle) {
            return;
        }

        toggle.addEventListener('click', event => {
            const isDesktop = window.matchMedia('(min-width: 993px)').matches;
            if (isDesktop) {
                return;
            }

            event.preventDefault();
            const willOpen = !item.classList.contains('is-open');
            closeSubmenus(item);
            item.classList.toggle('is-open', willOpen);
            toggle.setAttribute('aria-expanded', String(willOpen));
        });
    });

    document.addEventListener('click', event => {
        if (!nav.classList.contains('is-open')) {
            return;
        }
        const isClickInside = nav.contains(event.target) || menuToggle.contains(event.target);
        if (!isClickInside) {
            closeMenu();
        }
    });

    nav.querySelectorAll('.vf-nav__link').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('is-open')) {
                closeMenu();
            }
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            closeMenu();
        }
    });

    const handleResize = () => {
        const isDesktop = window.matchMedia('(min-width: 993px)').matches;
        if (isDesktop) {
            closeMenu();
        }
    };

    window.addEventListener('resize', handleResize);
})();

