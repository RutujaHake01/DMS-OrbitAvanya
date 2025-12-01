class NavigationComponent {
    constructor() {
        this.createNavigation();
    }

    createNavigation() {
        const nav = document.createElement('nav');
        nav.className = 'bg-white shadow-lg border-b border-gray-200 fixed top-0 left-0 right-0 z-50';
        nav.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16">
                    <div class="flex items-center">
                        <div class="flex-shrink-0">
                            <h1 class="text-xl font-bold text-gray-900">DMS OrbitAvanya</h1>
                        </div>
                        <div class="hidden md:block ml-10">
                            <div class="flex items-baseline space-x-4" id="navigation-menu">
                                <!-- Navigation items will be inserted here -->
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="text-sm text-gray-700" id="user-info">
                            <!-- User info will be inserted here -->
                        </div>
                        <button id="logout-btn" class="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertBefore(nav, document.body.firstChild);
        this.updateNavigation();
        this.bindEvents();
    }

    updateNavigation() {
        const user = window.authService.getCurrentUser();
        const navMenu = document.getElementById('navigation-menu');
        const userInfo = document.getElementById('user-info');

        if (!user) return;

        // Update user info
        userInfo.innerHTML = `
            <span class="font-medium">${user.name}</span>
            <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full ml-2">${user.role}</span>
        `;

        // Update navigation based on role
        const navItems = this.getNavigationItems(user.role);
        navMenu.innerHTML = navItems.map(item => `
            <a href="${item.href}" class="nav-item text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors ${this.isActive(item.href) ? 'bg-gray-100 text-gray-900' : ''}">
                ${item.label}
            </a>
        `).join('');
    }

    getNavigationItems(role) {
        const baseItems = [
            { label: 'Dashboard', href: 'dashboard.html' },
            { label: 'Search', href: 'search.html' }
        ];

        const roleItems = {
            admin: [
                { label: 'Create Index', href: 'create-index.html' },
                { label: 'Scan Queue', href: 'scan-queue.html' },
                { label: 'OCR Status', href: 'ocr-status.html' },
                { label: 'Index Master', href: 'index-master.html' },
                { label: 'User Management', href: 'users.html' },
                { label: 'Settings', href: 'settings.html' }
            ],
            operator: [
                { label: 'Create Index', href: 'create-index.html' },
                { label: 'Scan Queue', href: 'scan-queue.html' },
                { label: 'OCR Status', href: 'ocr-status.html' },
                { label: 'Index Master', href: 'index-master.html' }
            ],
            scanner: [
                { label: 'Scan Queue', href: 'scan-queue.html' },
                { label: 'OCR Status', href: 'ocr-status.html' }
            ],
            viewer: [
                { label: 'Index Master', href: 'index-master.html' }
            ]
        };

        return [...baseItems, ...(roleItems[role] || [])];
    }

    isActive(href) {
        const currentPath = window.location.pathname;
        const page = currentPath.split('/').pop() || 'dashboard.html';
        const targetPage = href.split('/').pop();
        return page === targetPage;
    }

    bindEvents() {
        document.getElementById('logout-btn').addEventListener('click', () => {
            window.authService.logout();
            window.location.href = 'login.html';
        });
    }
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (window.authService.isAuthenticated()) {
        new NavigationComponent();
        // Add margin to body for fixed navigation
        document.body.style.paddingTop = '64px';
    }
});