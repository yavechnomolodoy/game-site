<template>
  <div id="app">
    <HeaderComponent />
    <GameComponent />
    <MainContentComponent />
    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from './components/Шапка/Шапка.vue'
import GameComponent from './components/Игра/Игра.vue'
import MainContentComponent from './components/Основной-контент/Основной-контент.vue'
import FooterComponent from './components/Подвал/Подвал.vue'

export default {
  name: 'App',
  components: {
    HeaderComponent,
    GameComponent,
    MainContentComponent,
    FooterComponent
  }
}
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
