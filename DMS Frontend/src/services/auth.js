class AuthService {
    constructor() {
        this.users = [
            {
                id: 1,
                email: 'admin@dms.com',
                password: 'admin123',
                name: 'System Administrator',
                role: 'admin',
                permissions: ['all']
            },
            {
                id: 2,
                email: 'operator@dms.com',
                password: 'operator123',
                name: 'Document Operator',
                role: 'operator',
                permissions: ['create_index', 'scan_upload', 'view_documents', 'edit_metadata']
            },
            {
                id: 3,
                email: 'scanner@dms.com',
                password: 'scanner123',
                name: 'Document Scanner',
                role: 'scanner',
                permissions: ['scan_upload', 'view_documents']
            },
            {
                id: 4,
                email: 'viewer@dms.com',
                password: 'viewer123',
                name: 'Document Viewer',
                role: 'viewer',
                permissions: ['view_documents', 'search']
            }
        ];
        this.currentUser = null;
        this.init();
    }

    init() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    }

    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, user };
        }
        return { success: false, message: 'Invalid credentials' };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    isAuthenticated() {
        return !!this.currentUser;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    hasPermission(permission) {
        if (!this.currentUser) return false;
        return this.currentUser.permissions.includes('all') || 
               this.currentUser.permissions.includes(permission);
    }

    getRoleBasedRedirect() {
        if (!this.currentUser) return '/login.html';
        
        switch (this.currentUser.role) {
            case 'admin':
                return '/dashboard.html';
            case 'operator':
                return '/dashboard.html';
            case 'scanner':
                return '/scan-queue.html';
            case 'viewer':
                return '/search.html';
            default:
                return '/dashboard.html';
        }
    }
}

window.authService = new AuthService();