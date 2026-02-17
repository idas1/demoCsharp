<template>
  <div id="app">
    <header class="app-header">
      <div class="header-content">
        <h1>🛍️ Quản lý sản phẩm</h1>
        <p class="subtitle">Mini Project — ASP.NET Core + Vue 3 + SQL Server</p>
      </div>
    </header>

    <main class="app-main">
      <div class="grid-layout">
        <aside class="form-section">
          <ProductForm
            :editProduct="selectedProduct"
            @saved="onProductSaved"
            @cancelled="selectedProduct = null"
          />
        </aside>

        <section class="list-section">
          <ProductList
            :refreshKey="refreshKey"
            @edit="onEditProduct"
          />
        </section>
      </div>
    </main>

    <footer class="app-footer">
      <p>📘 Demo học tập — Full-stack CRUD Application</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductList from './components/ProductList.vue'
import ProductForm from './components/ProductForm.vue'

const selectedProduct = ref(null)
const refreshKey = ref(0)

const onEditProduct = (product) => {
  selectedProduct.value = { ...product }
}

const onProductSaved = () => {
  selectedProduct.value = null
  refreshKey.value++
}
</script>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.1));
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  padding: 28px 0;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  text-align: center;
}

.app-header h1 {
  margin: 0;
  font-size: 2rem;
  background: linear-gradient(135deg, #a5b4fc, #c4b5fd);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 700;
}

.subtitle {
  margin: 8px 0 0;
  color: #64748b;
  font-size: 0.95rem;
}

.app-main {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 32px 24px;
}

.grid-layout {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 28px;
  align-items: start;
}

.form-section {
  position: sticky;
  top: 24px;
}

.app-footer {
  text-align: center;
  padding: 20px;
  color: #475569;
  font-size: 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
}

@media (max-width: 900px) {
  .grid-layout {
    grid-template-columns: 1fr;
  }

  .form-section {
    position: static;
  }
}
</style>
