<template>
  <section class="game">
    <h2>🎮 Моя игра</h2>
    <button @click="incrementScore">Кликни меня!</button>
    <p>Очки: {{ score }}</p>
  </section>
</template>

<script>
export default {
  name: 'GameComponent',
  data() {
    return {
      score: 0
    }
  },
  methods: {
    incrementScore() {
      this.score++
    }
  }
}
</script>

<style scoped>
.game {
  padding: 2rem;
  text-align: center;
}
</style>
