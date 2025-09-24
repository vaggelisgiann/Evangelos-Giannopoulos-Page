
$('.nav').click(function(e) {
    e.preventDefault();
    var id = $(this).attr('id');
    $('html, body').animate({
        scrollTop: $('#' + id).offset().top
    }, 1000);
});


window.onscroll = function() {myFunction()};

function myFunction() {
  var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  var scrolled = (winScroll / height) * 100;
  document.getElementById("myBar").style.width = scrolled + "%";
}

function isInViewport(element) {
    var elementTop = $(element).offset().top;
    var elementBottom = elementTop + $(element).outerHeight();

    var viewportTop = $(window).scrollTop();
    var viewportBottom = viewportTop + $(window).height();

    return elementBottom > viewportTop && elementTop < viewportBottom;
}


function checkFadeInOut() {
    $('.section').each(function () {
        if (isInViewport(this)) {
            $(this).addClass('visible');
        } else {
            $(this).removeClass('visible');
        }
    });
}


$(window).on('scroll load', function () {
    checkFadeInOut();
});
$(document).ready(function() {
    $(".exp").click(function () {
    $(this).next().slideToggle(500);
});
});
let rotationAngle = 0;

$(document).ready(function() {
    let rotationAngle = 0;

    $('.dir-btn').click(function () {
        const img = $(this).find('img');
        const imgSrc = img.attr('src') || '';

        if (imgSrc.toLowerCase().includes('right')) {
            rotationAngle -= 90;
        } else if (imgSrc.toLowerCase().includes('left')) {
            rotationAngle += 90;
        }

        $('#certificateImage').css({
            transform: 'rotate(' + rotationAngle + 'deg)'
        });
    });
});
$(document).ready(function() {
    let rotationAngle = 0;
    const texts = [
        {
            title: "UAV Security/National Kapodistrian University of Athens",
            content: "This course covered areas like legal, technical and operational aspects of UAVs, their effects in modern warfare and societies and the future of UAV technology."
        },
        {
            title: "TCCC (Tactical Combat Casualty Care)/CLS Level 1/CoTCCC/Meducation/American Surgical Association",
            content: "This course trained me in the aspects of TCCC and the 'SMARCH-PAWS' sequence."
        },
        {
            title: "Strategy Reform and Business in an Uncertain Future/National and Kapodistrian University of Athens",
            content: "In this course I was introduced to the concept of uncertainty and strategic planning in business according to the corresponding level of uncertainty."
        },
        {
            title: "Microsoft Office Specialist/ACTA",
            content: "I'm certified as an expert user of Microsoft's tools like Office, Outlook and Edge."
        }
    ];

    function updateText(angle) {
        let normalized = ((angle % 360) + 360) % 360;
        let index = Math.floor(normalized / 90);

        const htmlContent = `<strong>${texts[index].title}</strong><br><p>${texts[index].content}</p>`;
        $('.blank').html(htmlContent);
    }

    $('.dir-btn').click(function () {
        if ($(this).hasClass('right-btn')) {
            rotationAngle += 90;
        } else if ($(this).hasClass('left-btn')) {
            rotationAngle -= 90;
        }

        $('#certificateImage').css({
            transform: 'rotate(' + rotationAngle + 'deg)'
        });

        updateText(rotationAngle);
    });

    updateText(rotationAngle);
});
$(document).ready(function () {
    updateText(0);
});
$(document).ready(function(){
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
  })
});
$(document).ready(function () {
    let pdfVisible = false;

    $('#viewPdf').click(function () {
        if (!pdfVisible) {
            $('#pdfContainer iframe').attr('src', 'Evangelos Giannopoulos.pdf');
            $('#pdfContainer').slideDown();
            $(this).text('Close CV').removeClass('btn-primary').addClass('btn-danger');
        } else {
            $('#pdfContainer').slideUp(function () {
                $('#pdfContainer iframe').attr('src', '');
            });
            $('#viewPdf').text('View CV (PDF)').removeClass('btn-danger').addClass('btn-primary');
        }

        pdfVisible = !pdfVisible;
    });
});
function setLanguage(lang) {
    $("[data-lang-en]").each(function () {
        const text = $(this).data('lang-' + lang);
        if (text !== undefined) {
            $(this).text(text);
        }
    });
}