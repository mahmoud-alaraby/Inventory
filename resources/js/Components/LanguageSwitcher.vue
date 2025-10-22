<template>
    <div class="relative inline-block">
        <button
            @click="toggleDropdown"
            class="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
            <span class="text-lg">{{ currentLanguage.flag }}</span>
            <span class="hidden sm:block">{{ currentLanguage.name }}</span>
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
        </button>

        <div
            v-if="isOpen"
            class="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50"
        >
            <div class="py-1">
                <button
                    v-for="language in languages"
                    :key="language.code"
                    @click="switchLanguage(language.code)"
                    class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    :class="{ 'bg-gray-50': language.code === currentLanguage.code }"
                >
                    <span class="text-lg mr-2">{{ language.flag }}</span>
                    <span>{{ language.name }}</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { usePage } from '@inertiajs/vue3';

const isOpen = ref(false);
const page = usePage();

const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
];

const currentLanguage = computed(() => {
    const locale = page.props.auth?.user?.locale || 'en';
    return languages.find(lang => lang.code === locale) || languages[0];
});

const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
};

const switchLanguage = (locale) => {
    isOpen.value = false;

    // Make a POST request to switch language
    fetch('/language/switch', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
        },
        body: JSON.stringify({ locale })
    }).then(() => {
        window.location.reload();
    });
};

// Close dropdown when clicking outside
const closeDropdown = (event) => {
    if (!event.target.closest('.relative')) {
        isOpen.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', closeDropdown);
});

onUnmounted(() => {
    document.removeEventListener('click', closeDropdown);
});
</script>