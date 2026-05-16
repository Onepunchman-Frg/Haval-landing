(function () {
    'use strict';

    var END_DATE = new Date();
    END_DATE.setDate(END_DATE.getDate() + 8);
    END_DATE.setHours(END_DATE.getHours() + 8);
    END_DATE.setMinutes(END_DATE.getMinutes() + 56);
    END_DATE.setSeconds(END_DATE.getSeconds() + 28);

    var CIRCLE_RADIUS = 33;
    var CIRCLE_LENGTH = 2 * Math.PI * CIRCLE_RADIUS;

    function initBurger() {
        var header = document.querySelector('.header');
        var burger = document.querySelector('.header__burger');
        if (!header || !burger) return;

        burger.addEventListener('click', function () {
            var open = header.classList.toggle('is-menu-open');
            burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    function initPhoneMask() {
        var input = document.querySelector('.form-popup__input');
        if (!input) return;

        input.addEventListener('input', function () {
            var digits = input.value.replace(/\D/g, '');
            if (digits.charAt(0) === '8') digits = '7' + digits.slice(1);
            if (digits.charAt(0) !== '7') digits = '7' + digits;

            var formatted = '+7';
            if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
            if (digits.length >= 4) formatted += ') ' + digits.slice(4, 7);
            if (digits.length >= 7) formatted += '-' + digits.slice(7, 9);
            if (digits.length >= 9) formatted += '-' + digits.slice(9, 11);

            input.value = formatted;
        });
    }

    function initForm() {
        var form = document.querySelector('.form-popup__form');
        var success = document.querySelector('.form-popup__success');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var phone = form.querySelector('.form-popup__input');
            var digits = phone.value.replace(/\D/g, '');

            if (digits.length < 11) {
                phone.focus();
                phone.setAttribute('aria-invalid', 'true');
                return;
            }

            phone.removeAttribute('aria-invalid');
            form.reset();
            if (success) success.classList.add('is-visible');
            setTimeout(function () {
                if (typeof $.fancybox !== 'undefined') $.fancybox.close();
            }, 1500);
        });
    }

    function initFancybox() {
        if (typeof $.fancybox === 'undefined') return;

        $('.js-open-form').fancybox({
            src: '#popup-form',
            type: 'inline',
            touch: false,
            afterShow: function () {
                var success = document.querySelector('.form-popup__success');
                if (success) success.classList.remove('is-visible');
            }
        });
    }

    function updateCountdown() {
        var container = document.querySelector('.timer-countdown');
        if (!container) return;

        var now = Date.now();
        var diff = Math.max(0, END_DATE.getTime() - now);
        var units = [
            { key: 'days', total: 86400000 },
            { key: 'hours', total: 3600000 },
            { key: 'minutes', total: 60000 },
            { key: 'seconds', total: 1000 }
        ];

        var remaining = diff;
        units.forEach(function (unit) {
            var value = Math.floor(remaining / unit.total);
            remaining -= value * unit.total;

            var el = container.querySelector('[data-unit="' + unit.key + '"]');
            if (!el) return;

            var valueEl = el.querySelector('.timer-countdown__value');
            var progressEl = el.querySelector('.timer-countdown__circle-progress');
            if (valueEl) valueEl.textContent = value;

            if (progressEl) {
                var max = unit.key === 'days' ? 30 : unit.key === 'hours' ? 24 : 60;
                var ratio = Math.min(1, value / max);
                var offset = CIRCLE_LENGTH * (1 - ratio);
                progressEl.setAttribute('stroke-dashoffset', offset);
            }
        });
    }

    function initCountdown() {
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    function initCountdownCircles() {
        document.querySelectorAll('.timer-countdown__circle-progress').forEach(function (el) {
            el.setAttribute('stroke-dasharray', CIRCLE_LENGTH);
            el.setAttribute('stroke-dashoffset', '0');
            el.setAttribute('r', CIRCLE_RADIUS);
            el.setAttribute('cx', '36');
            el.setAttribute('cy', '36');
        });

        document.querySelectorAll('.timer-countdown__circle-bg').forEach(function (el) {
            el.setAttribute('r', CIRCLE_RADIUS);
            el.setAttribute('cx', '36');
            el.setAttribute('cy', '36');
        });
    }

    function initColorSwatches() {
        document.querySelectorAll('.lot__colors').forEach(function (group) {
            var colors = group.querySelectorAll('.lot__color');
            var img = group.closest('.lot') && group.closest('.lot').querySelector('.lot__img');
            if (!colors.length || !img) return;

            colors.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    colors.forEach(function (c) { c.classList.remove('is-active'); });
                    btn.classList.add('is-active');
                    var src = btn.getAttribute('data-img');
                    if (src) img.setAttribute('src', src);
                });
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initBurger();
        initPhoneMask();
        initForm();
        initCountdownCircles();
        initCountdown();
        initColorSwatches();

        if (window.jQuery) {
            initFancybox();
        }
    });
})();
