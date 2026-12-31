console.log("Hi, welcome to my Portfolio Site :)")
function menuToggle() {
  var x = document.getElementById('myNavtoggle');
  var icon = x.querySelector('.icon i');

  if (x.className === 'navtoggle') {
      x.className += ' responsive';
      icon.classList.add('down'); // Rotate the icon
  } else {
      x.className = 'navtoggle';
      icon.classList.remove('down'); // Reset the rotation
  }
}

$(".rotate").click(function() {
  $(this).toggleClass("down"); 
});

$(window).on('load', function() {
  AOS.refresh();
});

jQuery(function ($) {
    var chart = $("#doughnutChart");
    var ring = $("#doughnutBg");
    if (!chart.length || !ring.length) return;

    var professional = "#FF8D19";
    var practical = "#5F9BAB";
    var technical = "#011E39";

    // Values set relative slice sizes. They aren't percentage scores.
    var skills = [
        { title: "Organisation",          value: 20, color: professional },
        { title: "Quality Assurance",     value: 17, color: practical },
        { title: "QGIS",                  value:  8, color: technical },

        { title: "Communication",         value: 18, color: professional },
        { title: "Data Analysis",         value: 10, color: practical },
        { title: "Python",                value:  5, color: technical },

        { title: "Problem Solving",       value: 20, color: professional },
        { title: "Video Editing",         value: 12, color: practical },
        { title: "DaVinci Resolve",       value: 12, color: technical },

        { title: "Attention to Detail",   value: 20, color: professional },
        { title: "Workflow Coordination", value: 18, color: practical },
        { title: "HTML & CSS",            value: 13, color: technical },

        { title: "Team Leadership",       value: 16, color: professional },
        { title: "Data Management",       value: 14, color: practical },
        { title: "Figma",                 value: 15, color: technical }
    ];

    var animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var duration = animate ? 400 : 0;
    var options = {
        baseOffset: 0,
        segmentShowStroke: false,
        segmentStrokeColor: "transparent",
        baseColor: "transparent",
        showTip: false,
        animation: animate
    };

    // Both layers use the same list so the outer highlight follows each slice.
    ring.attr("aria-hidden", "true").css("pointer-events", "none");
    ring.drawDoughnutChart(skills, $.extend({}, options, { percentageInnerCutout: 95 }));
    chart.drawDoughnutChart(skills, $.extend({}, options, { percentageInnerCutout: 60 }));

    var slices = chart.find("path[data-order]");
    var highlights = ring.find("path[data-order]");
    var summary = chart.find(".doughnutSummary");
    var label = chart.find(".doughnutSummaryTitle");
    summary.css({
        width: "52%", height: "auto", margin: 0,
        transform: "translate(-50%, -50%)", pointerEvents: "none"
    });
    label.css({ position: "static", margin: 0, lineHeight: 1.3, fontSize: "" });
    chart.find(".doughnutSummaryNumber").hide();

    function showSkill(index) {
        label.text(skills[index].title);
        summary.show();
        highlights.not(":eq(" + index + ")").stop(true).fadeOut(duration);
        highlights.eq(index).stop(true).fadeIn(duration);
    }

    slices.each(function (index) {
        $(this).attr({ role: "img", "aria-label": skills[index].title })
    .css("cursor", "pointer")
    .on("mouseenter focus click", function () {
    showSkill(index);
})
.on("mouseleave", function () {
    if (window.matchMedia("(hover: hover)").matches) {
        summary.hide();
        highlights.stop(true, true).fadeOut(duration);
    }
});
    });
    showSkill(0);
});
