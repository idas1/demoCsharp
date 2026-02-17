<template>
  <div class="product-list">
    <h2>📦 Danh sách sản phẩm</h2>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Đang tải dữ liệu...</p>
    </div>

    <div v-else-if="products.length === 0" class="empty-state">
      <p>🛒 Chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!</p>
    </div>

    <div v-else class="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên sản phẩm</th>
            <th>Giá (VNĐ)</th>
            <th>Số lượng</th>
            <th>Ngày tạo</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <td>{{ product.id }}</td>
            <td class="product-name">{{ product.name }}</td>
            <td class="product-price">{{ formatPrice(product.price) }}</td>
            <td class="product-quantity">{{ product.quantity }}</td>
            <td class="product-date">{{ formatDate(product.createdAt) }}</td>
            <td class="actions">
              <button class="btn-edit" @click="$emit('edit', product)" title="Sửa">
                ✏️ Sửa
              </button>
              <button class="btn-delete" @click="handleDelete(product)" title="Xóa">
                🗑️ Xóa
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="error" class="error-message">
      ❌ {{ error }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import productService from '../services/productService'

const props = defineProps({
  refreshKey: Number
})

const emit = defineEmits(['edit'])

const products = ref([])
const loading = ref(true)
const error = ref('')

const fetchProducts = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await productService.getAll()
    products.value = response.data
  } catch (err) {
    error.value = 'Không thể tải danh sách sản phẩm. Hãy kiểm tra backend đang chạy.'
    console.error('Error fetching products:', err)
  } finally {
    loading.value = false
  }
}

const handleDelete = async (product) => {
  if (!confirm(`Bạn có chắc muốn xóa sản phẩm "${product.name}"?`)) return

  try {
    await productService.delete(product.id)
    await fetchProducts()
  } catch (err) {
    error.value = 'Không thể xóa sản phẩm. Vui lòng thử lại.'
    console.error('Error deleting product:', err)
  }
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN').format(price)
}

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Watch refreshKey to reload data
import { watch } from 'vue'
watch(() => props.refreshKey, () => {
  fetchProducts()
})

onMounted(() => {
  fetchProducts()
})

defineExpose({ fetchProducts })
</script>

<style scoped>
.product-list {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.product-list h2 {
  margin: 0 0 24px 0;
  font-size: 1.4rem;
  color: #e2e8f0;
  font-weight: 600;
}

.table-container {
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

thead {
  background: rgba(99, 102, 241, 0.15);
}

th {
  padding: 14px 16px;
  text-align: left;
  font-weight: 600;
  color: #a5b4fc;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

td {
  padding: 14px 16px;
  color: #cbd5e1;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
}

tbody tr {
  transition: background 0.2s ease;
}

tbody tr:hover {
  background: rgba(99, 102, 241, 0.08);
}

.product-name {
  font-weight: 500;
  color: #f1f5f9;
}

.product-price {
  font-weight: 600;
  color: #34d399;
}

.product-quantity {
  font-weight: 500;
}

.product-date {
  font-size: 0.85rem;
  color: #94a3b8;
}

.actions {
  display: flex;
  gap: 8px;
  white-space: nowrap;
}

.btn-edit, .btn-delete {
  padding: 6px 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-edit {
  background: rgba(99, 102, 241, 0.2);
  color: #a5b4fc;
  border: 1px solid rgba(99, 102, 241, 0.3);
}

.btn-edit:hover {
  background: rgba(99, 102, 241, 0.35);
  transform: translateY(-1px);
}

.btn-delete {
  background: rgba(239, 68, 68, 0.15);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.25);
}

.btn-delete:hover {
  background: rgba(239, 68, 68, 0.3);
  transform: translateY(-1px);
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 0;
  color: #94a3b8;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(99, 102, 241, 0.2);
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 12px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.empty-state {
  text-align: center;
  padding: 48px 0;
  color: #94a3b8;
  font-size: 1.1rem;
}

.error-message {
  margin-top: 16px;
  padding: 12px 16px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 10px;
  color: #fca5a5;
  font-size: 0.9rem;
}
</style>
