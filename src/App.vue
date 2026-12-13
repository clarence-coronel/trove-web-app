<script setup lang="ts">
import Nav from './components/features/Nav.vue'
import RootLayout from './components/layouts/RootLayout.vue'
</script>

<script setup lang="ts"></script>

<template>
  <RootLayout>
    <template #desktop-nav>
      <Nav />
    </template>

    <template #content>
      <RouterView />
    </template>
  </RootLayout>
</template>
