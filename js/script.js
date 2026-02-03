// グローバルナビゲーション
// const globalNav = document.querySelector('.l-header__nav');
const globalNavBtn = document.querySelector('.l-header__navBtn');
const globalNavCloseBtn = document.querySelector('.l-header__navClose');


globalNavBtn.addEventListener('click', () => {
    document.body.classList.add('is-open');
});
globalNavCloseBtn.addEventListener('click', () => {
    document.body.classList.remove('is-open');
});




document.addEventListener('DOMContentLoaded', () => {
    const navBtn = document.querySelector('.l-header__navBtn');
    const mobileMenu = document.querySelector('.p-mobile-menu');
    const closeBtn = document.querySelector('.p-mobile-menu__close-button');
    const menuLinks = document.querySelectorAll('.p-mobile-menu__nav a'); // メニュー内の全リンク

    // メニューを開く
    if (navBtn && mobileMenu) {
        navBtn.addEventListener('click', (e) => {
            // 現在のページへのリンクであっても、まずはメニューを表示させる
            mobileMenu.classList.add('is-open');
        });
    }

    // メニューを閉じる
    if (closeBtn && mobileMenu) {
        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('is-open');
        });
    }

    // 【重要】メニュー内のリンクをクリックした時、ページ遷移前にメニューを閉じる
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('is-open')) {
                mobileMenu.classList.remove('is-open');
            }
        });
    });
});