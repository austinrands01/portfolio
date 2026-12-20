/*!
 * Adapted from Start Bootstrap Agency (MIT).
 * Local menu, modal, and navigation behavior; no CDN required.
 */
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('#mainNav');
    const menu = document.querySelector('#navbarResponsive');
    const toggle = document.querySelector('.navbar-toggler');
    const links = [...document.querySelectorAll('#navbarResponsive .nav-link')];
    const setMenu = open => {
        if (!menu || !toggle) return;
        menu.classList.toggle('show', open);
        toggle.setAttribute('aria-expanded', String(open));
    };
    toggle?.addEventListener('click', () => setMenu(!menu.classList.contains('show')));
    links.forEach(link => link.addEventListener('click', () => setMenu(false)));
    const updateNavigation = () => {
        nav?.classList.toggle('navbar-shrink', window.scrollY > 0);
        let current = '';
        links.forEach(link => {
            const target = document.querySelector(link.hash);
            if (target && target.getBoundingClientRect().top <= 130) current = link.hash;
        });
        links.forEach(link => link.classList.toggle('active', link.hash === current));
    };
    window.addEventListener('scroll', updateNavigation, {passive:true});
    updateNavigation();

    let activeModal = null;
    let trigger = null;
    let scrollY = 0;
    const focusables = modal => [...modal.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && el.getClientRects().length);
    function openModal(modal, opener) {
        if (activeModal) return;
        activeModal = modal; trigger = opener; scrollY = window.scrollY;
        modal.style.display = 'block';
        modal.classList.add('show');
        modal.removeAttribute('aria-hidden');
        modal.setAttribute('aria-modal','true');
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
        [...document.body.children].forEach(el => {
            if (el !== modal && el.tagName !== 'SCRIPT') el.inert = true;
        });
        modal.scrollTop = 0;
        modal.focus();
    }
    function closeModal() {
        if (!activeModal) return;
        const modal = activeModal;
        modal.classList.remove('show');
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden','true');
        modal.removeAttribute('aria-modal');
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        [...document.body.children].forEach(el => el.inert = false);
        activeModal = null;
        window.scrollTo(0,scrollY);
        trigger?.focus({preventScroll:true});
        trigger = null;
    }
    document.querySelectorAll('[data-bs-toggle="modal"]').forEach(link => link.addEventListener('click', event => {
        const modal = document.querySelector(link.hash);
        if (modal) { event.preventDefault(); openModal(modal,link); }
    }));
    document.querySelectorAll('[data-bs-dismiss="modal"]').forEach(button => button.addEventListener('click',closeModal));
    document.querySelectorAll('.portfolio-modal').forEach(modal => modal.addEventListener('click',event => { if (event.target === modal) closeModal(); }));
    document.addEventListener('keydown', event => {
        if (!activeModal) return;
        if (event.key === 'Escape') { event.preventDefault(); closeModal(); }
        if (event.key === 'Tab') {
            const items = focusables(activeModal);
            const first = items[0], last = items[items.length-1];
            if (!first) { event.preventDefault(); return; }
            if (event.shiftKey && (document.activeElement === first || document.activeElement === activeModal)) {event.preventDefault(); last.focus();}
            else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first.focus();}
        }
    });
});
