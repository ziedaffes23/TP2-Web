// Car Rent - Interactive Catalogue Filtering & UI Helpers

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('catalogueSearch');
    const availabilityToggle = document.getElementById('onlyAvailableSwitch');
    const categoryPills = document.querySelectorAll('[data-category-filter]');
    const vehicleCards = document.querySelectorAll('[data-vehicle-card]');
    const emptyFilterState = document.getElementById('catalogueEmptyFilter');
    const visibleCountEl = document.getElementById('catalogueVisibleCount');

    if (!vehicleCards.length) return;

    let activeCategory = 'all';

    function applyFilters() {
        const query = (searchInput?.value || '').trim().toLowerCase();
        const onlyAvailable = availabilityToggle?.checked || false;
        let visibleCount = 0;

        vehicleCards.forEach(card => {
            const searchText = (card.dataset.search || '').toLowerCase();
            const category = card.dataset.category || '';
            const isAvailable = card.dataset.available === 'true';

            const matchesQuery = !query || searchText.includes(query);
            const matchesCategory = activeCategory === 'all' || category === activeCategory;
            const matchesAvail = !onlyAvailable || isAvailable;

            const show = matchesQuery && matchesCategory && matchesAvail;
            card.classList.toggle('d-none', !show);
            if (show) visibleCount++;
        });

        if (visibleCountEl) {
            visibleCountEl.textContent = visibleCount;
        }
        if (emptyFilterState) {
            emptyFilterState.classList.toggle('d-none', visibleCount > 0);
        }
    }

    searchInput?.addEventListener('input', applyFilters);
    availabilityToggle?.addEventListener('change', applyFilters);

    categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            categoryPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeCategory = pill.dataset.categoryFilter || 'all';
            applyFilters();
        });
    });
});
