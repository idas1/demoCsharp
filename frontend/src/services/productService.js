import axios from 'axios'

const apiClient = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
})

export default {
    // Lấy danh sách tất cả sản phẩm
    getAll() {
        return apiClient.get('/products')
    },

    // Lấy sản phẩm theo ID
    getById(id) {
        return apiClient.get(`/products/${id}`)
    },

    // Tạo sản phẩm mới
    create(product) {
        return apiClient.post('/products', product)
    },

    // Cập nhật sản phẩm
    update(id, product) {
        return apiClient.put(`/products/${id}`, product)
    },

    // Xóa sản phẩm
    delete(id) {
        return apiClient.delete(`/products/${id}`)
    }
}
