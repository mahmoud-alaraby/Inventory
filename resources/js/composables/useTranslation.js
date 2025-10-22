import { get } from 'lodash';

export function useTranslation() {
    const $t = (key, replacements = {}) => {
        // Get the current locale from the page props or default to 'en'
        const locale = window.appLocale || 'en';

        // In a real implementation, you would fetch translations from the backend
        // For now, we'll use a simple approach with static translations
        const translations = {
            en: {
                general: {
                    dashboard: 'Dashboard',
                    pos: 'POS',
                    orders: 'Orders',
                    transactions: 'Transactions',
                    categories: 'Categories',
                    unit_types: 'Unit Types',
                    suppliers: 'Suppliers',
                    products: 'Products',
                    customers: 'Customers',
                    employees: 'Employees',
                    salaries: 'Salaries',
                    expenses: 'Expenses',
                    settings: 'Settings',
                    search_product: 'Search product...',
                    search: 'Search',
                    add: 'Add',
                    edit: 'Edit',
                    delete: 'Delete',
                    save: 'Save',
                    cancel: 'Cancel',
                    confirm: 'Confirm',
                    back: 'Back',
                    next: 'Next',
                    previous: 'Previous',
                    loading: 'Loading...',
                    no_data: 'No data available',
                    actions: 'Actions',
                    active: 'Active',
                    inactive: 'Inactive',
                    pending: 'Pending',
                    completed: 'Completed',
                    cancelled: 'Cancelled',
                    total: 'Total',
                    since_last_month: 'Since last month',
                    traffic: 'Traffic',
                    up: 'Up',
                    down: 'Down',
                }
            },
            ar: {
                general: {
                    dashboard: 'لوحة التحكم',
                    pos: 'نقطة البيع',
                    orders: 'الطلبات',
                    transactions: 'المعاملات',
                    categories: 'الفئات',
                    unit_types: 'أنواع الوحدات',
                    suppliers: 'الموردين',
                    products: 'المنتجات',
                    customers: 'العملاء',
                    employees: 'الموظفين',
                    salaries: 'المرتبات',
                    expenses: 'المصروفات',
                    settings: 'الإعدادات',
                    search_product: 'البحث عن منتج...',
                    search: 'بحث',
                    add: 'إضافة',
                    edit: 'تعديل',
                    delete: 'حذف',
                    save: 'حفظ',
                    cancel: 'إلغاء',
                    confirm: 'تأكيد',
                    back: 'رجوع',
                    next: 'التالي',
                    previous: 'السابق',
                    loading: 'جارٍ التحميل...',
                    no_data: 'لا توجد بيانات متاحة',
                    actions: 'الإجراءات',
                    active: 'نشط',
                    inactive: 'غير نشط',
                    pending: 'في الانتظار',
                    completed: 'مكتمل',
                    cancelled: 'ملغي',
                    total: 'الإجمالي',
                    since_last_month: 'منذ الشهر الماضي',
                    traffic: 'الحركة',
                    up: 'ارتفاع',
                    down: 'انخفاض',
                }
            }
        };

        let translation = get(translations, `${locale}.${key}`, key);

        // Replace placeholders in the translation
        Object.keys(replacements).forEach(replacement => {
            translation = translation.replace(`:${replacement}`, replacements[replacement]);
        });

        return translation;
    };

    return { $t };
}