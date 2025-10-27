<script setup>
  useHead({
  title: "Pamir Traveller"
});
import 'animate.css'

import { useI18n, useLocalePath } from '#imports'
const language = ref('ru');
</script>



<template>
  <div>
    <NuxtLayout >
      <NuxtPage/>
    </NuxtLayout>
  </div>
</template>

<style>
@import url("animate.css");
</style>
