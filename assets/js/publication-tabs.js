(function () {
  document.querySelectorAll('.publications').forEach(function (section) {
    var tablist = section.querySelector('.publication-tabs');
    if (!tablist) return;

    var tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    var publishedTab = tabs.find(function (tab) {
      return tab.getAttribute('aria-controls') === 'panel-published';
    });
    var directionGroup = section.querySelector('.publication-directions');

    function activateTab(activeTab) {
      tabs.forEach(function (tab) {
        var selected = tab === activeTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab);
      });
      tab.addEventListener('keydown', function (event) {
        var nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        else return;

        event.preventDefault();
        activateTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
      });
    });

    if (publishedTab && directionGroup) {
      var directionButtons = Array.from(directionGroup.querySelectorAll('[data-direction]'));
      var papers = Array.from(section.querySelectorAll('#bibliography-published > li'));
      var directionHeading = section.querySelector('.publication-direction-heading');
      var filterStatus = section.querySelector('.publication-filter-status');
      var emptyMessage = section.querySelector('.publication-empty');

      function selectDirection(activeButton) {
        var direction = activeButton.dataset.direction;
        var showAll = direction === 'all';
        var visibleCount = 0;

        directionButtons.forEach(function (button) {
          button.setAttribute('aria-pressed', String(button === activeButton));
        });

        papers.forEach(function (paper) {
          var visible = showAll || paper.dataset.researchDirection === direction;
          paper.hidden = !visible;
          if (visible) visibleCount += 1;
        });

        directionHeading.textContent = showAll ? '' : activeButton.dataset.label;
        directionHeading.hidden = showAll;
        emptyMessage.hidden = visibleCount > 0 || showAll;
        filterStatus.textContent = activeButton.dataset.label + ': ' + visibleCount +
          (visibleCount === 1 ? ' publication' : ' publications');
      }

      directionButtons.forEach(function (button) {
        button.addEventListener('click', function () {
          selectDirection(button);
        });
      });

      document.querySelectorAll('.publication-direction-link').forEach(function (link) {
        link.addEventListener('click', function (event) {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          var button = directionButtons.find(function (candidate) {
            return candidate.dataset.direction === link.dataset.publicationDirection;
          });
          if (!button) return;

          event.preventDefault();
          activateTab(publishedTab);
          selectDirection(button);
          button.focus({ preventScroll: true });
          var heading = document.getElementById('publications');
          if (heading) {
            heading.scrollIntoView({
              block: 'start',
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
            });
          }
        });
      });

      directionGroup.hidden = false;
    }

    activateTab(tabs[0]);
    section.classList.add('tabs-ready');
    tablist.hidden = false;
  });
})();
