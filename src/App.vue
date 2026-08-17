<script setup lang="ts">
import { onMounted } from 'vue'
import TheNavbar from './components/TheNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import SolutionsSection from './components/SolutionsSection.vue'
import ProcessSection from './components/ProcessSection.vue'
import ContactSection from './components/ContactSection.vue'
import TheFooter from './components/TheFooter.vue'
import { detectByIp } from './i18n/locale'

onMounted(() => {
  detectByIp()
})
</script>

<template>
  <TheNavbar />
  <main>
    <HeroSection />
    <ServicesSection />
    <SolutionsSection />
    <ProcessSection />
    <ContactSection />
  </main>
  <TheFooter />
</template>
