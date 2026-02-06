/* ============================================
   Healthcare Pathway — Application Logic
   Mt. Hood Community College
   ============================================ */

(function () {
    'use strict';

    // ── State ──
    let currentFilter = 'all';
    let quizAnswers = {};
    let previousFocus = null;

    // ── Route map ──
    const ROUTES = {
        'home':    'section-home',
        'pathway': 'section-pathway',
        'programs':'section-programs',
        'matrix':  'section-matrix',
        'quiz':    'section-quiz'
    };

    // ── Initialization ──
    function init() {
        renderHome();
        renderPathway();
        renderProgramCards();
        renderMatrix();
        renderQuiz();
        initRouter();
        initFilterBar();
        initModalClose();
    }

    // ============================================
    //  ROUTER
    // ============================================
    function initRouter() {
        window.addEventListener('hashchange', handleRoute);
        handleRoute();
    }

    function handleRoute() {
        var hash = (location.hash || '#home').slice(1);

        // Program detail route: #program/st, #program/rc, #program/pta
        if (hash.startsWith('program/')) {
            var programId = hash.split('/')[1].toUpperCase();
            if (PROGRAMS[programId]) {
                showSection('section-program-detail');
                renderProgramDetail(programId);
                setActiveNav('programs');
                window.scrollTo(0, 0);
                return;
            }
        }

        var sectionId = ROUTES[hash];
        if (!sectionId) {
            sectionId = ROUTES['home'];
            hash = 'home';
        }

        showSection(sectionId);
        setActiveNav(hash);
        window.scrollTo(0, 0);
    }

    function showSection(sectionId) {
        var sections = document.querySelectorAll('.page-section');
        for (var i = 0; i < sections.length; i++) {
            sections[i].classList.remove('active');
        }
        var target = document.getElementById(sectionId);
        if (target) {
            target.classList.add('active');
        }
    }

    function setActiveNav(routeKey) {
        var links = document.querySelectorAll('.nav-link');
        for (var i = 0; i < links.length; i++) {
            links[i].classList.remove('active');
            var href = links[i].getAttribute('href');
            if (href === '#' + routeKey) {
                links[i].classList.add('active');
            }
        }
    }

    // ============================================
    //  HOME
    // ============================================
    function renderHome() {
        document.getElementById('home-intro').textContent = ABOUT_CONTENT.intro;
        document.getElementById('why-problem').textContent = ABOUT_CONTENT.problem;
        document.getElementById('why-solution').textContent = ABOUT_CONTENT.solution;
        document.getElementById('why-collaboration').textContent = ABOUT_CONTENT.collaboration;

        var ul = document.getElementById('why-benefits');
        var html = '';
        for (var i = 0; i < ABOUT_CONTENT.benefits.length; i++) {
            html += '<li>' + escapeHtml(ABOUT_CONTENT.benefits[i]) + '</li>';
        }
        ul.innerHTML = html;
    }

    // ============================================
    //  PATHWAY VIEW
    // ============================================
    function renderPathway() {
        var grid = document.getElementById('pathway-grid');
        var html = '';

        for (var t = 0; t < TERMS.length; t++) {
            var term = TERMS[t];
            html += '<div class="term-column"><h3>' + term + ' Term</h3>';

            var keys = Object.keys(COURSES);
            for (var k = 0; k < keys.length; k++) {
                var courseId = keys[k];
                var course = COURSES[courseId];
                if (course.term !== term) continue;

                var programClasses = [];
                var labels = '';
                var progNames = Object.keys(course.programs);
                for (var p = 0; p < progNames.length; p++) {
                    var prog = progNames[p];
                    var req = course.programs[prog];
                    if (req.type === 'none') continue;
                    programClasses.push(prog);
                    var typeLabel = req.type === 'entry' ? 'Entry' : 'Completion';
                    labels += '<span class="label label-' + req.type + '">' + typeLabel + '</span>';
                    labels += '<span class="label label-' + prog.toLowerCase() + '">' + prog + '</span>';
                }

                var borderClass = programClasses.length > 1 ? 'multi-program' :
                    (programClasses.length === 1 ? programClasses[0].toLowerCase() + '-course' : '');

                html += '<div class="course-card ' + borderClass + '"'
                    + ' tabindex="0"'
                    + ' role="button"'
                    + ' aria-label="' + escapeHtml(course.code + ' ' + course.title) + ' — click for details"'
                    + ' data-course="' + courseId + '"'
                    + ' data-programs="' + programClasses.join(',') + '">'
                    + '<div class="course-code">' + escapeHtml(course.code) + '</div>'
                    + '<div class="course-title">' + escapeHtml(course.title) + '</div>'
                    + '<div class="course-labels">' + labels + '</div>'
                    + '</div>';
            }

            html += '</div>';
        }

        grid.innerHTML = html;

        // Attach click/keydown to course cards
        var cards = grid.querySelectorAll('.course-card');
        for (var c = 0; c < cards.length; c++) {
            cards[c].addEventListener('click', onCourseCardClick);
            cards[c].addEventListener('keydown', onCourseCardKey);
        }
    }

    // ── Filtering ──
    function initFilterBar() {
        var buttons = document.querySelectorAll('.filter-btn');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener('click', onFilterClick);
        }
    }

    function onFilterClick(e) {
        var filter = e.currentTarget.getAttribute('data-filter');
        currentFilter = filter;

        var buttons = document.querySelectorAll('.filter-btn');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].classList.remove('active');
        }
        e.currentTarget.classList.add('active');

        applyFilter();
    }

    function applyFilter() {
        var cards = document.querySelectorAll('#pathway-grid .course-card');
        for (var i = 0; i < cards.length; i++) {
            var card = cards[i];
            if (currentFilter === 'all') {
                card.classList.remove('filtered-out');
            } else {
                var progs = card.getAttribute('data-programs').split(',');
                if (progs.indexOf(currentFilter) >= 0) {
                    card.classList.remove('filtered-out');
                } else {
                    card.classList.add('filtered-out');
                }
            }
        }
    }

    // ── Course card events ──
    function onCourseCardClick(e) {
        var courseId = e.currentTarget.getAttribute('data-course');
        openCourseModal(courseId);
    }

    function onCourseCardKey(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            var courseId = e.currentTarget.getAttribute('data-course');
            openCourseModal(courseId);
        }
    }

    // ============================================
    //  PROGRAM CARDS
    // ============================================
    function renderProgramCards() {
        var container = document.getElementById('program-cards');
        var html = '';
        var keys = ['ST', 'RC', 'PTA'];

        for (var i = 0; i < keys.length; i++) {
            var prog = PROGRAMS[keys[i]];
            html += '<div class="program-card ' + prog.id + '"'
                + ' tabindex="0" role="button"'
                + ' aria-label="Explore ' + escapeHtml(prog.name) + '"'
                + ' data-program="' + keys[i] + '">'
                + '<h3>' + escapeHtml(prog.name) + '</h3>'
                + '<p class="program-desc">' + escapeHtml(prog.description) + '</p>'
                + '<p class="program-settings"><strong>Work settings:</strong> ' + escapeHtml(prog.settings) + '</p>'
                + '<span class="explore-btn" aria-hidden="true">Explore Program</span>'
                + '</div>';
        }

        container.innerHTML = html;

        var cards = container.querySelectorAll('.program-card');
        for (var c = 0; c < cards.length; c++) {
            cards[c].addEventListener('click', onProgramCardClick);
            cards[c].addEventListener('keydown', onProgramCardKey);
        }
    }

    function onProgramCardClick(e) {
        var id = e.currentTarget.getAttribute('data-program').toLowerCase();
        location.hash = 'program/' + id;
    }

    function onProgramCardKey(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            var id = e.currentTarget.getAttribute('data-program').toLowerCase();
            location.hash = 'program/' + id;
        }
    }

    // ============================================
    //  PROGRAM DETAIL
    // ============================================
    function renderProgramDetail(programId) {
        var prog = PROGRAMS[programId];
        var container = document.getElementById('program-detail-content');
        var html = '';

        // Header
        html += '<div class="program-detail-header ' + prog.id + '">'
            + '<div class="program-name">' + escapeHtml(prog.name) + '</div>'
            + '<p>' + escapeHtml(prog.description) + '</p>'
            + '</div>';

        // Entry requirements
        html += '<div class="requirements-block">'
            + '<h3>Entry Requirements</h3>'
            + '<p class="req-desc">Complete these courses before applying to the program:</p>'
            + '<div class="req-grid">';

        for (var i = 0; i < prog.entry.length; i++) {
            var c = COURSES[prog.entry[i]];
            html += '<div class="req-item">'
                + '<div class="course-code">' + escapeHtml(c.code) + '</div>'
                + '<div class="course-title">' + escapeHtml(c.title) + '</div>'
                + '<div class="req-term">' + escapeHtml(c.term) + '</div>'
                + '</div>';
        }
        html += '</div></div>';

        // Completion requirements
        if (prog.completion.length > 0) {
            html += '<div class="requirements-block">'
                + '<h3>Completion Requirements</h3>'
                + '<p class="req-desc">Complete these courses during or after the program:</p>'
                + '<div class="req-grid">';

            for (var j = 0; j < prog.completion.length; j++) {
                var cc = COURSES[prog.completion[j]];
                html += '<div class="req-item">'
                    + '<div class="course-code">' + escapeHtml(cc.code) + '</div>'
                    + '<div class="course-title">' + escapeHtml(cc.title) + '</div>'
                    + '<div class="req-term">' + escapeHtml(cc.term) + '</div>'
                    + '</div>';
            }
            html += '</div></div>';
        }

        // Flexibility
        if (prog.flexibility.length > 0) {
            html += '<div class="flexibility-box">'
                + '<h4>Flexibility &amp; Alternatives</h4><ul>';
            for (var f = 0; f < prog.flexibility.length; f++) {
                html += '<li>' + escapeHtml(prog.flexibility[f]) + '</li>';
            }
            html += '</ul></div>';
        }

        // Step tracker
        html += '<div class="step-tracker">'
            + '<h4>Recommended Term-by-Term Sequence</h4>';
        for (var s = 0; s < prog.steps.length; s++) {
            var step = prog.steps[s];
            html += '<div class="step">'
                + '<div class="step-number">' + (s + 1) + '</div>'
                + '<div class="step-body">'
                + '<div class="step-term">' + escapeHtml(step.term) + '</div>'
                + '<div class="step-courses">' + escapeHtml(step.courses) + '</div>'
                + '</div></div>';
        }
        html += '</div>';

        // Back button
        html += '<div style="text-align:center; margin-top:1.5rem;">'
            + '<a href="#programs" class="btn btn-primary">Back to Programs</a>'
            + '</div>';

        container.innerHTML = html;
    }

    // ============================================
    //  REQUIREMENTS MATRIX
    // ============================================
    function renderMatrix() {
        renderMatrixTable();
        renderMatrixCards();
        renderMatrixNotes();
    }

    function renderMatrixTable() {
        var wrapper = document.getElementById('matrix-table-wrapper');
        var html = '<table class="matrix-table" role="grid">'
            + '<thead><tr>'
            + '<th scope="col">Course</th>'
            + '<th scope="col" class="st-col">ST Entry</th>'
            + '<th scope="col" class="st-col">ST Completion</th>'
            + '<th scope="col" class="rc-col">RC Entry</th>'
            + '<th scope="col" class="rc-col">RC Completion</th>'
            + '<th scope="col" class="pta-col">PTA Entry</th>'
            + '<th scope="col" class="pta-col">PTA Completion</th>'
            + '</tr></thead><tbody>';

        var keys = Object.keys(COURSES);
        for (var i = 0; i < keys.length; i++) {
            var course = COURSES[keys[i]];
            html += '<tr>';
            html += '<td>' + escapeHtml(course.code)
                + '<span class="course-name-sub">' + escapeHtml(course.title) + '</span></td>';

            var programKeys = ['ST', 'RC', 'PTA'];
            for (var p = 0; p < programKeys.length; p++) {
                var prog = programKeys[p];
                var req = course.programs[prog];
                // Entry column
                if (req.type === 'entry') {
                    html += '<td><span class="matrix-check entry" title="Entry requirement" aria-label="Yes, entry requirement">E</span></td>';
                } else {
                    html += '<td><span class="matrix-dash" aria-label="Not required">&mdash;</span></td>';
                }
                // Completion column
                if (req.type === 'completion') {
                    html += '<td><span class="matrix-check completion" title="Completion requirement" aria-label="Yes, completion requirement">C</span></td>';
                } else {
                    html += '<td><span class="matrix-dash" aria-label="Not required">&mdash;</span></td>';
                }
            }

            html += '</tr>';
        }

        html += '</tbody></table>';
        wrapper.innerHTML = html;
    }

    function renderMatrixCards() {
        var container = document.getElementById('matrix-cards');
        var html = '';
        var keys = Object.keys(COURSES);

        for (var i = 0; i < keys.length; i++) {
            var course = COURSES[keys[i]];
            html += '<div class="matrix-card">'
                + '<h4>' + escapeHtml(course.code) + '</h4>'
                + '<div class="matrix-card-subtitle">' + escapeHtml(course.title) + ' &mdash; ' + escapeHtml(course.term) + '</div>'
                + '<div class="matrix-card-programs">';

            var programKeys = ['ST', 'RC', 'PTA'];
            for (var p = 0; p < programKeys.length; p++) {
                var prog = programKeys[p];
                var req = course.programs[prog];
                var status = req.type === 'entry' ? 'Entry' : (req.type === 'completion' ? 'Completion' : 'N/A');
                html += '<div class="matrix-card-program">'
                    + '<span class="program-label">' + prog + '</span>'
                    + '<span>' + status + '</span>'
                    + '</div>';
            }

            html += '</div></div>';
        }

        container.innerHTML = html;
    }

    function renderMatrixNotes() {
        var container = document.getElementById('matrix-notes');
        var html = '<h3>Program-Specific Flexibility Notes</h3>';

        var keys = ['ST', 'RC', 'PTA'];
        for (var i = 0; i < keys.length; i++) {
            var prog = PROGRAMS[keys[i]];
            if (prog.flexibility.length === 0) continue;
            html += '<div class="matrix-note-group ' + prog.id + '">'
                + '<h4>' + escapeHtml(prog.name) + '</h4><ul>';
            for (var f = 0; f < prog.flexibility.length; f++) {
                html += '<li>' + escapeHtml(prog.flexibility[f]) + '</li>';
            }
            html += '</ul></div>';
        }

        container.innerHTML = html;
    }

    // ============================================
    //  QUIZ
    // ============================================
    function renderQuiz() {
        var container = document.getElementById('quiz-questions');
        var html = '';

        for (var q = 0; q < QUIZ_QUESTIONS.length; q++) {
            var question = QUIZ_QUESTIONS[q];
            html += '<div class="question-block" data-question="' + question.id + '">'
                + '<h3>Question ' + (q + 1) + ': ' + escapeHtml(question.question) + '</h3>'
                + '<div class="option-group">';

            for (var o = 0; o < question.options.length; o++) {
                var opt = question.options[o];
                html += '<button class="option-btn" data-question-id="' + question.id + '" data-value="' + opt.value + '">'
                    + '<strong>' + escapeHtml(opt.label) + '</strong>'
                    + escapeHtml(opt.detail)
                    + '</button>';
            }

            html += '</div></div>';
        }

        container.innerHTML = html;

        var buttons = container.querySelectorAll('.option-btn');
        for (var b = 0; b < buttons.length; b++) {
            buttons[b].addEventListener('click', onQuizOptionClick);
        }
    }

    function onQuizOptionClick(e) {
        var btn = e.currentTarget;
        var qId = btn.getAttribute('data-question-id');
        var value = btn.getAttribute('data-value');

        quizAnswers[qId] = value;

        // Highlight selected
        var siblings = btn.parentElement.querySelectorAll('.option-btn');
        for (var i = 0; i < siblings.length; i++) {
            siblings[i].classList.remove('selected');
        }
        btn.classList.add('selected');

        // Check if all questions answered
        if (Object.keys(quizAnswers).length === QUIZ_QUESTIONS.length) {
            showQuizResult();
        }
    }

    function showQuizResult() {
        var scores = { ST: 0, RC: 0, PTA: 0 };

        for (var q = 0; q < QUIZ_QUESTIONS.length; q++) {
            var question = QUIZ_QUESTIONS[q];
            var answer = quizAnswers[question.id];
            for (var o = 0; o < question.options.length; o++) {
                if (question.options[o].value === answer) {
                    var pts = question.options[o].points;
                    scores.ST += pts.ST;
                    scores.RC += pts.RC;
                    scores.PTA += pts.PTA;
                }
            }
        }

        // Rank programs by score
        var ranked = [
            { key: 'ST', score: scores.ST },
            { key: 'RC', score: scores.RC },
            { key: 'PTA', score: scores.PTA }
        ];
        ranked.sort(function (a, b) { return b.score - a.score; });

        var maxScore = ranked[0].score;
        var winner = ranked[0].key;
        var prog = PROGRAMS[winner];

        // Description for each program
        var descriptions = {
            ST: 'This profile aligns with Surgical Technology \u2014 someone drawn to the precision and discipline of the operating room, comfortable in a structured team role, and energized by the craft of flawless procedural execution. Surgical technologists work in a focused, high-stakes environment where attention to detail directly impacts patient outcomes.',
            RC: 'This profile aligns with Respiratory Care \u2014 someone who thrives on clinical problem-solving, values autonomy, and is comfortable managing patients across a wide range of acuity levels. Respiratory therapists move between units, interpret diagnostic data, make independent treatment decisions, and respond to life-threatening emergencies.',
            PTA: 'This profile aligns with Physical Therapist Assistant \u2014 someone who values long-term patient relationships, finds energy in coaching and encouragement, and prefers a positive, rehabilitation-focused environment. PTAs guide patients through recovery over weeks and months, celebrating milestones and building meaningful connections.'
        };

        var resultHtml = '<strong>Strongest match: ' + escapeHtml(prog.name) + ' (' + winner + ')</strong>';
        resultHtml += '<p style="margin-top: 0.75rem;">' + descriptions[winner] + '</p>';

        // Score breakdown bar chart
        resultHtml += '<div style="margin-top: 1.25rem;">'
            + '<strong style="font-size: 0.9rem;">Score Breakdown</strong>';

        for (var r = 0; r < ranked.length; r++) {
            var item = ranked[r];
            var pct = maxScore > 0 ? Math.round((item.score / maxScore) * 100) : 0;
            var barColor = PROGRAMS[item.key].color;
            resultHtml += '<div style="margin-top: 0.5rem;">'
                + '<div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.2rem;">'
                + '<span>' + escapeHtml(PROGRAMS[item.key].name) + '</span>'
                + '<span>' + item.score + ' pts</span>'
                + '</div>'
                + '<div style="background: #e9ecef; border-radius: 4px; height: 10px; overflow: hidden;">'
                + '<div style="width: ' + pct + '%; background: ' + barColor + '; height: 100%; border-radius: 4px; transition: width 0.6s ease;"></div>'
                + '</div></div>';
        }
        resultHtml += '</div>';

        // Second-place note if close
        if (ranked.length > 1 && ranked[1].score > 0) {
            var gap = ranked[0].score - ranked[1].score;
            var second = PROGRAMS[ranked[1].key];
            if (gap <= 3) {
                resultHtml += '<p style="margin-top: 1rem; font-size: 0.9rem;"><strong>Note:</strong> '
                    + escapeHtml(second.name) + ' scored closely. This student may benefit from exploring both programs before committing.</p>';
            }
        }

        resultHtml += '<div style="margin-top: 1.25rem;">'
            + '<a href="#program/' + prog.id + '" class="btn btn-primary btn-sm">View ' + escapeHtml(prog.name) + ' Details</a>'
            + '</div>';

        document.getElementById('quiz-result-text').innerHTML = resultHtml;
        var box = document.getElementById('quiz-recommendation');
        box.classList.add('visible');
    }

    // ============================================
    //  COURSE DETAIL MODAL
    // ============================================
    function openCourseModal(courseId) {
        var course = COURSES[courseId];
        if (!course) return;

        previousFocus = document.activeElement;

        var modal = document.getElementById('course-modal');
        var title = document.getElementById('modal-title');
        var body = document.getElementById('modal-body');

        title.textContent = course.code + ' \u2014 ' + course.title;

        var html = '<p><strong>Term:</strong> ' + escapeHtml(course.term) + '</p>'
            + '<p><strong>Description:</strong> ' + escapeHtml(course.description) + '</p>';

        // Programs and requirement types
        var progList = [];
        var progNames = Object.keys(course.programs);
        for (var i = 0; i < progNames.length; i++) {
            var req = course.programs[progNames[i]];
            if (req.type !== 'none') {
                progList.push(progNames[i] + ' (' + req.type + ')');
            }
        }
        html += '<p><strong>Used by:</strong> ' + escapeHtml(progList.join(', ')) + '</p>';

        body.innerHTML = html;

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');

        // Focus the close button
        var closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();

        // Trap focus and listen for Escape
        modal.addEventListener('keydown', onModalKeyDown);
    }

    function closeModal() {
        var modal = document.getElementById('course-modal');
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        modal.removeEventListener('keydown', onModalKeyDown);

        if (previousFocus) {
            previousFocus.focus();
            previousFocus = null;
        }
    }

    function initModalClose() {
        var modal = document.getElementById('course-modal');
        var closeBtn = modal.querySelector('.modal-close');

        closeBtn.addEventListener('click', closeModal);

        // Click backdrop to close
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    function onModalKeyDown(e) {
        if (e.key === 'Escape') {
            closeModal();
            return;
        }

        // Focus trap
        if (e.key === 'Tab') {
            var modal = document.getElementById('course-modal');
            var focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (focusable.length === 0) return;
            var first = focusable[0];
            var last = focusable[focusable.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
            } else {
                if (document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        }
    }

    // ============================================
    //  UTILITIES
    // ============================================
    function escapeHtml(str) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    // ── Boot ──
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
