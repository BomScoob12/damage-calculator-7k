<script setup lang="ts">
import InputBase from './InputBase.vue';
import type { Buff } from '../constants/type';

interface Props {
  title: string;
  buffs: Buff[];
  placeholder?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'e.g., Skill Damage Bonus'
});

const emit = defineEmits<{
  'add-buff': [];
  'remove-buff': [index: number];
  'update-buff': [index: number, field: 'note' | 'valuePercent', value: string | number];
}>();

const handleAddBuff = () => {
  emit('add-buff');
};

const handleRemoveBuff = (index: number) => {
  emit('remove-buff', index);
};

const handleUpdateBuff = (index: number, field: 'note' | 'valuePercent', value: string | number) => {
  emit('update-buff', index, field, value);
};
</script>

<template>
  <div class="buff-section">
    <div class="section-header">
      <h4 class="section-title">{{ title }}</h4>
      <button 
        type="button" 
        class="add-btn" 
        @click="handleAddBuff"
        :title="`Add ${title}`"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Add Buff
      </button>
    </div>
    
    <div v-if="buffs.length === 0" class="empty-state">
      <p>No {{ title.toLowerCase() }} added. Click "Add Buff" to add one.</p>
    </div>
    
    <div v-else class="buff-list">
      <div 
        v-for="(buff, index) in buffs" 
        :key="index" 
        class="buff-row"
      >
        <div class="buff-inputs">
          <InputBase 
            :model-value="buff.note" 
            title="Buff Name" 
            :placeholder="placeholder"
            type="text"
            @update:model-value="(value) => handleUpdateBuff(index, 'note', value)"
          />
          <InputBase 
            :model-value="buff.valuePercent" 
            title="Value %" 
            placeholder="e.g., 25"
            @update:model-value="(value) => handleUpdateBuff(index, 'valuePercent', value)"
          />
        </div>
        <button 
          type="button" 
          class="remove-btn" 
          @click="handleRemoveBuff(index)"
          title="Remove this buff"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.buff-section {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}

.add-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-btn:hover {
  background: var(--primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--text-muted);
  font-style: italic;
  background: var(--bg-secondary);
  border: 2px dashed var(--border);
  border-radius: var(--radius);
}

.buff-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.buff-row {
  display: flex;
  align-items: flex-end;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: all 0.2s ease;
}

.buff-row:hover {
  border-color: var(--border-light);
  box-shadow: var(--shadow-sm);
}

.buff-inputs {
  flex: 1;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--spacing-md);
}

.remove-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: var(--error);
  color: white;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.remove-btn:hover {
  background: #dc2626;
  transform: translateY(-1px);
  box-shadow: var(--shadow);
}

/* Mobile Optimizations */
@media (max-width: 767px) {
  .section-header {
    flex-direction: column;
    align-items: stretch;
    gap: var(--spacing-md);
  }
  
  .buff-inputs {
    grid-template-columns: 1fr;
    gap: var(--spacing-sm);
  }
  
  .buff-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .remove-btn {
    align-self: flex-end;
    width: auto;
    padding: var(--spacing-xs) var(--spacing-sm);
  }
}
</style>