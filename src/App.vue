<script setup lang="ts">
import CalculatorForm from './components/CalculatorForm.vue';

const githubLink = 'https://github.com/bomscoob12';
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="container">
        <div class="header-content animate-fade-in">
          <h1 class="title">
            <span class="title-main">7K Rebirth</span>
            <span class="title-sub">Damage Calculator</span>
          </h1>
          <p class="description">
            Calculate your damage output with precision and optimize your gameplay strategy
          </p>
        </div>
      </div>
    </header>

    <main class="main">
      <div class="container">
        <CalculatorForm />
      </div>
    </main>

    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <p class="footer-text">
            Made with ❤️ by 
            <a 
              :href="githubLink" 
              target="_blank" 
              rel="noopener noreferrer"
              class="footer-link"
            >
              bomscoob
            </a>
          </p>
          <a 
            :href="githubLink" 
            target="_blank" 
            rel="noopener noreferrer"
            class="social-link"
            aria-label="GitHub Profile"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  padding: var(--spacing-2xl) 0;
  background: rgba(255, 255, 255, 0.02);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(10px);
}

.header-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.title {
  margin-bottom: var(--spacing-lg);
}

.title-main {
  display: block;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 800;
  margin-bottom: var(--spacing-xs);
}

.title-sub {
  display: block;
  color: var(--text-secondary);
  font-weight: 400;
  font-size: clamp(1rem, 2.5vw, 1.25rem);
}

.description {
  font-size: 1.1rem;
  max-width: 500px;
  margin: 0 auto;
  opacity: 0.9;
}

.main {
  flex: 1;
  padding: var(--spacing-2xl) 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer {
  padding: var(--spacing-xl) 0;
  border-top: 1px solid var(--border);
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.footer-content {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-lg);
  flex-wrap: wrap;
  text-align: center;
}

.footer-text {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.footer-link {
  color: var(--text-secondary);
  font-weight: 600;
  transition: all 0.2s ease;
}

.footer-link:hover {
  color: var(--primary);
  text-decoration: none;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--bg-tertiary);
  border-radius: 50%;
  color: var(--text-secondary);
  transition: all 0.3s ease;
  border: 1px solid var(--border);
}

.social-link:hover {
  background: var(--primary);
  color: white;
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary);
}

@media (max-width: 768px) {
  .header {
    padding: var(--spacing-xl) 0;
  }
  
  .main {
    padding: var(--spacing-xl) 0;
  }
  
  .footer-content {
    flex-direction: column;
    gap: var(--spacing-md);
  }
}
</style>
