class StorageService {
    constructor() {
        this.documents = this.loadDocuments();
        this.activities = this.loadActivities();
        this.users = this.loadUsers();
        this.settings = this.loadSettings();
    }

    // Documents
    loadDocuments() {
        const saved = localStorage.getItem('dms_documents');
        return saved ? JSON.parse(saved) : this.getDefaultDocuments();
    }

    saveDocuments() {
        localStorage.setItem('dms_documents', JSON.stringify(this.documents));
    }

    getDefaultDocuments() {
        return [
            {
                id: 'DOC001',
                fileName: 'Land_Registry_2024_001.pdf',
                fileType: 'Land Registry',
                fileNumber: 'LR-2024-001',
                dateRegistered: '2024-01-15',
                ownerName: 'John Smith',
                villageName: 'Green Valley',
                surveyNumber: 'SV-2024-001',
                category: 'Legal',
                documentType: 'Title Deed',
                documentDate: '2024-01-10',
                tags: ['urgent', 'verified'],
                storageDate: '2024-01-15',
                physicalLocation: 'Cabinet A-1',
                classification: 'Confidential',
                pageType: 'A4',
                pageCount: 12,
                barcode: 'DOC001123456789',
                status: 'processed',
                ocrConfidence: 95.5,
                uploadDate: '2024-01-15',
                uploadedBy: 'operator@dms.com'
            },
            {
                id: 'DOC002',
                fileName: 'Survey_Map_2024_002.pdf',
                fileType: 'Survey Map',
                fileNumber: 'SM-2024-002',
                dateRegistered: '2024-01-16',
                ownerName: 'Sarah Johnson',
                villageName: 'Hillside',
                surveyNumber: 'SV-2024-002',
                category: 'Technical',
                documentType: 'Survey Document',
                documentDate: '2024-01-12',
                tags: ['draft', 'review'],
                storageDate: '2024-01-16',
                physicalLocation: 'Cabinet B-2',
                classification: 'Internal',
                pageType: 'A3',
                pageCount: 8,
                barcode: 'DOC002987654321',
                status: 'pending_ocr',
                ocrConfidence: 0,
                uploadDate: '2024-01-16',
                uploadedBy: 'scanner@dms.com'
            }
        ];
    }

    // Activities
    loadActivities() {
        const saved = localStorage.getItem('dms_activities');
        return saved ? JSON.parse(saved) : this.getDefaultActivities();
    }

    saveActivities() {
        localStorage.setItem('dms_activities', JSON.stringify(this.activities));
    }

    getDefaultActivities() {
        return [
            {
                id: 1,
                action: 'Document Uploaded',
                documentId: 'DOC001',
                user: 'operator@dms.com',
                timestamp: new Date().toISOString(),
                details: 'Land Registry document uploaded successfully'
            },
            {
                id: 2,
                action: 'OCR Processing',
                documentId: 'DOC002',
                user: 'system',
                timestamp: new Date(Date.now() - 3600000).toISOString(),
                details: 'OCR processing started'
            },
            {
                id: 3,
                action: 'Index Created',
                documentId: 'DOC001',
                user: 'admin@dms.com',
                timestamp: new Date(Date.now() - 7200000).toISOString(),
                details: 'Document index created with metadata'
            }
        ];
    }

    // Users
    loadUsers() {
        const saved = localStorage.getItem('dms_users');
        return saved ? JSON.parse(saved) : [];
    }

    saveUsers() {
        localStorage.setItem('dms_users', JSON.stringify(this.users));
    }

    // Settings
    loadSettings() {
        const saved = localStorage.getItem('dms_settings');
        return saved ? JSON.parse(saved) : this.getDefaultSettings();
    }

    saveSettings() {
        localStorage.setItem('dms_settings', JSON.stringify(this.settings));
    }

    getDefaultSettings() {
        return {
            barcode: {
                format: 'CODE128',
                width: 2,
                height: 100
            },
            storage: {
                retentionDays: 2555,
                autoBackup: true
            },
            ocr: {
                language: 'eng',
                confidenceThreshold: 85
            }
        };
    }

    // Document operations
    addDocument(document) {
        document.id = this.generateId();
        document.uploadDate = new Date().toISOString();
        this.documents.push(document);
        this.saveDocuments();
        return document;
    }

    updateDocument(id, updates) {
        const index = this.documents.findIndex(d => d.id === id);
        if (index !== -1) {
            this.documents[index] = { ...this.documents[index], ...updates };
            this.saveDocuments();
            return this.documents[index];
        }
        return null;
    }

    deleteDocument(id) {
        const index = this.documents.findIndex(d => d.id === id);
        if (index !== -1) {
            this.documents.splice(index, 1);
            this.saveDocuments();
            return true;
        }
        return false;
    }

    searchDocuments(query, filters = {}) {
        let results = this.documents;

        // Text search
        if (query) {
            const searchTerm = query.toLowerCase();
            results = results.filter(doc => 
                Object.values(doc).some(value => 
                    String(value).toLowerCase().includes(searchTerm)
                )
            );
        }

        // Apply filters
        Object.keys(filters).forEach(key => {
            if (filters[key]) {
                results = results.filter(doc => {
                    const docValue = String(doc[key]).toLowerCase();
                    const filterValue = String(filters[key]).toLowerCase();
                    return docValue.includes(filterValue);
                });
            }
        });

        return results;
    }

    // Activity operations
    addActivity(activity) {
        activity.id = this.activities.length + 1;
        activity.timestamp = new Date().toISOString();
        this.activities.unshift(activity);
        this.saveActivities();
    }

    generateId() {
        return 'DOC' + String(this.documents.length + 1).padStart(3, '0');
    }

    // Statistics
    getStats() {
        const total = this.documents.length;
        const today = new Date().toDateString();
        const scannedToday = this.documents.filter(d => 
            new Date(d.uploadDate).toDateString() === today
        ).length;
        const pending = this.documents.filter(d => d.status === 'pending').length;
        const ocrErrors = this.documents.filter(d => 
            d.status === 'ocr_error' || (d.ocrConfidence && d.ocrConfidence < 70)
        ).length;

        return { total, scannedToday, pending, ocrErrors };
    }
}

window.storageService = new StorageService();