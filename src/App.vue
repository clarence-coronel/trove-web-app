<script setup lang="ts">
import { useRoute } from 'vue-router'
import DesktopNav from './components/features/nav/DesktopNav.vue'
import MobileNav from './components/features/nav/MobileNav.vue'
import RootLayout from './components/layouts/RootLayout.vue'

const route = useRoute()
</script>

<template>
  <RouterView v-if="route.meta.layout === 'blank'" />

  <RootLayout v-else>
    <template #desktop-nav>
      <DesktopNav />
    </template>

    <template #content>
      <RouterView />
    </template>

    <template #mobile-nav>
      <MobileNav />
    </template>
  </RootLayout>
</template>
