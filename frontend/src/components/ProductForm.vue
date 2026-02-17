<template>
  <div class="product-form">
    <h2>{{ isEditing ? '✏️ Sửa sản phẩm' : '➕ Thêm sản phẩm mới' }}</h2>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">Tên sản phẩm <span class="required">*</span></label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          placeholder="Nhập tên sản phẩm..."
          maxlength="200"
          required
        />
        <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="price">Giá (VNĐ) <span class="required">*</span></label>
          <input
            id="price"
            v-model.number="form.price"
            type="number"
            placeholder="0"
            min="0"
            step="0.01"
            required
          />
          <span v-if="errors.price" class="field-error">{{ errors.price }}</span>
        </div>

        <div class="form-group">
          <label for="quantity">Số lượng <span class="required">*</span></label>
          <input
            id="quantity"
            v-model.number="form.quantity"
            type="number"
            placeholder="0"
            min="0"
            required
          />
          <span v-if="errors.quantity" class="field-error">{{ errors.quantity }}</span>
        </div>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-submit" :disabled="submitting">
          <span v-if="submitting" class="btn-spinner"></span>
          {{ isEditing ? '💾 Cập nhật' : '➕ Thêm mới' }}
        </button>
        <button v-if="isEditing" type="button" class="btn-cancel" @click="cancelEdit">
          ❌ Hủy
        </button>
      </div>

      <div v-if="successMessage" class="success-message">
        ✅ {{ successMessage }}
      </div>

      <div v-if="errorMessage" class="error-message">
        ❌ {{ errorMessage }}
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import productService from '../services/productService'

const props = defineProps({
  editProduct: Object
})

const emit = defineEmits(['saved', 'cancelled'])

const isEditing = ref(false)
const submitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const form = reactive({
  name: '',
  price: 0,
  quantity: 0
})

const errors = reactive({
  name: '',
  price: '',
  quantity: ''
})

// Watch editProduct prop to fill form
watch(() => props.editProduct, (newVal) => {
  if (newVal) {
    isEditing.value = true
    form.name = newVal.name
    form.price = newVal.price
    form.quantity = newVal.quantity
    clearMessages()
  }
}, { deep: true })

const validate = () => {
  let valid = true
  errors.name = ''
  errors.price = ''
  errors.quantity = ''

  if (!form.name || form.name.trim() === '') {
    errors.name = 'Tên sản phẩm không được để trống'
    valid = false
  }
  if (form.price < 0) {
    errors.price = 'Giá phải lớn hơn hoặc bằng 0'
    valid = false
  }
  if (form.quantity < 0 || !Number.isInteger(form.quantity)) {
    errors.quantity = 'Số lượng phải là số nguyên >= 0'
    valid = false
  }
  return valid
}

const handleSubmit = async () => {
  if (!validate()) return

  submitting.value = true
  clearMessages()

  try {
    const productData = {
      name: form.name.trim(),
      price: form.price,
      quantity: form.quantity
    }

    if (isEditing.value) {
      await productService.update(props.editProduct.id, productData)
      successMessage.value = `Đã cập nhật sản phẩm "${productData.name}" thành công!`
    } else {
      await productService.create(productData)
      successMessage.value = `Đã thêm sản phẩm "${productData.name}" thành công!`
    }

    resetForm()
    emit('saved')

    setTimeout(() => { successMessage.value = '' }, 3000)
  } catch (err) {
    errorMessage.value = 'Có lỗi xảy ra. Vui lòng thử lại.'
    console.error('Error saving product:', err)
  } finally {
    submitting.value = false
  }
}

const cancelEdit = () => {
  resetForm()
  emit('cancelled')
}

const resetForm = () => {
  form.name = ''
  form.price = 0
  form.quantity = 0
  isEditing.value = false
  errors.name = ''
  errors.price = ''
  errors.quantity = ''
}

const clearMessages = () => {
  successMessage.value = ''
  errorMessage.value = ''
}
</script>

<style scoped>
.product-form {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.product-form h2 {
  margin: 0 0 24px 0;
  font-size: 1.4rem;
  color: #e2e8f0;
  font-weight: 600;
}

.form-group {
  margin-bottom: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #94a3b8;
}

.required {
  color: #f87171;
}

input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  color: #f1f5f9;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  outline: none;
  box-sizing: border-box;
}

input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

input::placeholder {
  color: #475569;
}

.field-error {
  display: block;
  margin-top: 6px;
  font-size: 0.8rem;
  color: #f87171;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.btn-submit, .btn-cancel {
  padding: 12px 28px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.btn-submit {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-cancel {
  background: rgba(239, 68, 68, 0.15);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.25);
}

.btn-cancel:hover {
  background: rgba(239, 68, 68, 0.25);
  transform: translateY(-2px);
}

.btn-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.success-message {
  margin-top: 16px;
  padding: 12px 16px;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: 10px;
  color: #86efac;
  font-size: 0.9rem;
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

@media (max-width: 600px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
