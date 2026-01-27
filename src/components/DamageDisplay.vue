<script setup lang="ts">
interface Props {
  damage: number;
}

defineProps<Props>();
</script>

<template>
  <div class="damage-display">
    <h3>Damage Result</h3>
    <div class="damage-value">{{ damage.toLocaleString() }}</div>
  </div>
</template>

<style scoped>
.damage-display {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  text-align: center;
  color: white;
  position: relative;
  overflow: hidden;
}

.damage-display::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(255, 255, 255, 0.1), transparent);
  pointer-events: none;
}

.damage-display h3 {
  font-size: 1rem;
  margin-bottom: var(--spacing-md);
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 600;
}

.damage-value {
  font-size: clamp(2rem, 8vw, 3.5rem);
  font-weight: 800;
  line-height: 1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 1;
}

@media (max-width: 767px) {
  .damage-display {
    padding: var(--spacing-lg);
  }
  
  .damage-value {
    font-size: clamp(1.75rem, 10vw, 2.5rem);
  }
}
</style>