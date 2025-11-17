<template>
  <div id="app">
    <Header />
    <MainContent />
    <Footer />
  </div>
</template>

<script>
import Header from './components/Header/Header.vue'
import MainContent from './components/MainContent/MainContent.vue' 
import Footer from './components/Footer/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    MainContent,
    Footer
  }
}
</script>

<style>
/* ваши стили */
</style>
