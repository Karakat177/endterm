$(document).ready(function() {
    // ===== FORM VALIDATION =====
    $('#contactForm').submit(function(e) {
        e.preventDefault();

        let name = $('#name').val().trim();
        let email = $('#email').val().trim();
        let message = $('#message').val().trim();
        let valid = true;


        $('input, textarea').removeClass('is-invalid');


        if (name === '') {
            $('#name').addClass('is-invalid');
            valid = false;
        }


        if (email === '') {
            $('#email').addClass('is-invalid');
            valid = false;
        } else {
            let emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailReg.test(email)) {
                $('#email').addClass('is-invalid');
                valid = false;
            }
        }


        if (message === '') {
            $('#message').addClass('is-invalid');
            valid = false;
        }

        if (valid) {
            alert(`✅ Thank you, ${name}! Your message has been sent successfully.`);
            $('#contactForm')[0].reset();
        }
    });

    // ===== CARD HOVER ANIMATION =====
    $('.card').hover(
        function() { $(this).fadeTo(200, 0.9); },
        function() { $(this).fadeTo(200, 1); }
    );

    // ===== DARK/LIGHT MODE TOGGLE =====
    const themeToggle = $('#theme-toggle');
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') enableDarkMode();
    else disableDarkMode();

    themeToggle.click(function() {
        if ($('body').hasClass('dark-mode')) disableDarkMode();
        else enableDarkMode();
    });

    function enableDarkMode() {
        $('body').addClass('dark-mode');
        $('header, footer, .card, .contact-info, .hero, .about, .gallery').addClass('dark-mode');
        $('.hero h1').css('color', '#ffd700');
        $('.hero p').css('color', '#ffffff');
        $('.contact-info p').css('color', '#ffffff');
        $('header nav a').css('color', '#f5f5f5');
        $('#theme-toggle').text('☀ Light Mode').removeClass('btn-light').addClass('btn-dark');
        localStorage.setItem('theme', 'dark');
    }

    function disableDarkMode() {
        $('body').removeClass('dark-mode');
        $('header, footer, .card, .contact-info, .hero, .about, .gallery').removeClass('dark-mode');
        $('.hero h1, .hero p, .contact-info p').css('color', '');
        $('header nav a').css('color', '');
        $('#theme-toggle').text('🌙 Dark Mode').removeClass('btn-dark').addClass('btn-light');
        localStorage.setItem('theme', 'light');
    }
});
