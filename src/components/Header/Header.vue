<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">🟢</span>
          <h1 class="site-title">{{ siteTitle }}</h1>
        </div>
        
        <nav class="navigation">
          <ul class="nav-list">
            <li class="nav-item"><a href="#game" class="nav-link">Игра</a></li>
            <li class="nav-item"><a href="#about" class="nav-link">О сайте</a></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'HeaderComponent',
  data() {
    return {
      siteTitle: 'Vue.js Игровой Сайт'
    }
  }
}
</script>

<style scoped>
.header {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.site-title {
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 1.5rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  transition: background 0.3s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Мобильная версия */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  
  .site-title {
    font-size: 1rem;
  }
  
  .nav-list {
    gap: 1rem;
  }
  
  .nav-link {
    padding: 0.4rem 0.8rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .nav-list {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .container {
    padding: 0 0.5rem;
  }
}
</style>
