// Initialize Lucide Icons
lucide.createIcons();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Collapsible Menu Logic
const menuTriggers = document.querySelectorAll('.menu-trigger');

menuTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const content = trigger.nextElementSibling;
        const icon = trigger.querySelector('.icon-state');
        const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';

        // Close all other sections
        document.querySelectorAll('.menu-content').forEach(c => {
            c.style.maxHeight = '0px';
            c.style.opacity = '0';
        });
        document.querySelectorAll('.menu-trigger').forEach(t => {
            t.classList.remove('bg-[#2C1A11]', 'text-[#FDFBF7]');
            t.classList.add('bg-white', 'text-[#2C1A11]');
            const i = t.querySelector('.icon-state');
            if (i) {
                // We need to re-render the icon or just swap classes if it was an SVG but Lucide renders SVG inside the i tag.
                // Simpler approach: Lucide replaces <i> with <svg>. We can't change the data-lucide attr dynamically easily without re-running createIcons.
                // Instead, let's rotate the existing SVG.
                i.style.transform = 'rotate(0deg)';
            }
        });

        if (!isOpen) {
            content.style.maxHeight = '1000px';
            content.style.opacity = '1';
            
            // Active State
            trigger.classList.remove('bg-white', 'text-[#2C1A11]');
            trigger.classList.add('bg-[#2C1A11]', 'text-[#FDFBF7]');
            
            if (icon) {
                 icon.style.transform = 'rotate(180deg)';
                 icon.style.transition = 'transform 0.3s';
            }
        }
    });
});

// Set default open state for first item if exists
const firstTrigger = document.querySelector('.menu-trigger');
if (firstTrigger) {
    // Simulating a click to open the first one by default, or setting styles manually
    // Manual setting to avoid animation on load
    const content = firstTrigger.nextElementSibling;
    if(content) {
        content.style.maxHeight = '1000px';
        content.style.opacity = '1';
        firstTrigger.classList.remove('bg-white', 'text-[#2C1A11]');
        firstTrigger.classList.add('bg-[#2C1A11]', 'text-[#FDFBF7]');
        const icon = firstTrigger.querySelector('.icon-state');
        if(icon) {
            icon.style.transform = 'rotate(180deg)';
        }
    }
}

// Menu Page Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-grid-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => {
                b.classList.remove('bg-[#D98E2E]', 'text-[#2C1A11]', 'shadow-lg', 'scale-105');
                b.classList.add('bg-white', 'text-[#5D4037]');
            });
            btn.classList.remove('bg-white', 'text-[#5D4037]');
            btn.classList.add('bg-[#D98E2E]', 'text-[#2C1A11]', 'shadow-lg', 'scale-105');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}