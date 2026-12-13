<script setup lang="ts"></script>

<template>
  <div class="flex flex-col md:flex-row w-screen h-screen overflow-hidden">
    <aside class="max-md:hidden shrink-0">
      <slot name="desktop-nav" />
    </aside>

    <main class="flex-1 min-w-0 overflow-y-auto">
      <slot name="content" />
    </main>

    <aside class="md:hidden w-full">
      <slot name="mobile-nav" />
    </aside>
  </div>
</template>
