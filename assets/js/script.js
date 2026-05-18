// Load Header and Footer
async function loadComponents() {
    try {
        // Load Header
        const headerRes = await fetch('assets/components/header.html');
        const headerHTML = await headerRes.text();
        document.getElementById('header-placeholder').innerHTML = headerHTML;

        // Load Footer
        const footerRes = await fetch('assets/components/footer.html');
        const footerHTML = await footerRes.text();
        document.getElementById('footer-placeholder').innerHTML = footerHTML;
    } catch (error) {
        console.error("Error loading components:", error);
    }
}

// Image Modal Function
function enlargeImage(el) {
    const modal = document.getElementById('modal');
    document.getElementById('modalImage').src = el.querySelector('img').src;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Initialize when page loads
window.onload = loadComponents;