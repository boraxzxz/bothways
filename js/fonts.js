/** The fonts wait in a "print" stylesheet, so a slow font server can't hold back the page. */
const fonts = document.querySelector('[data-fonts]');
const use = () => { fonts.media = 'all'; };
if (fonts.sheet) use();
else fonts.addEventListener('load', use, { once: true });
