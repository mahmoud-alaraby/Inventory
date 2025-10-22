import './bootstrap';
import '../css/app.css';

// styles
import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/assets/styles/tailwind.css";

import 'notivue/notification.css' // Only needed if using built-in notifications
import 'notivue/animations.css' // Only needed if using built-in animations

import { createApp, h } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { ZiggyVue } from '../../vendor/tightenco/ziggy';
import { createNotivue } from 'notivue'
import { useTranslation } from './composables/useTranslation'

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const notivue = createNotivue(/* options */)

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.vue`, import.meta.glob('./Pages/**/*.vue')),
    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(App, props) });

        // Make translation function globally available
        const { $t } = useTranslation();
        app.config.globalProperties.$t = $t;

        // Set current locale from Laravel
        window.appLocale = props.initialPage.props.auth?.user?.locale || 'en';

        return app
            .use(plugin)
            .use(ZiggyVue)
            .use(notivue)
            .mount(el);
    },
    progress: {
        color: '#334155',
        showSpinner: true,
    },
});
