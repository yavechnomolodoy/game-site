// Главный файл приложения Vue.js
import { createApp } from 'vue'
import App from './App.vue'

// Импортируем глобальные стили
import './styles/main.css'

// Создаем и монтируем приложение Vue
const app = createApp(App)
app.mount('#app')

console.log('🚀 Приложение Vue.js успешно запущено!')
