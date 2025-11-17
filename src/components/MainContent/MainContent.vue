<template>
  <section class="main-content">
    <div class="container">
      <h2>📖 О нашем проекте</h2>
      <p>Этот сайт создан на Vue.js с независимыми компонентами.</p>
      <div class="features">
        <div class="feature">🎮 Встроенная игра</div>
        <div class="feature">📱 Адаптивный дизайн</div>
        <div class="feature">⚡ Быстрая загрузка</div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'MainContentComponent'
}
</script>

<style scoped>
.main-content {
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  margin: 1rem 0;
  border-radius: 10px;
  text-align: center;
}

.features {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.feature {
  background: #f0f0f0;
  padding: 1rem;
  border-radius: 8px;
  min-width: 150px;
}
</style>
