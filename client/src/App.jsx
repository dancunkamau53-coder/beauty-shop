import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

// Components
import Header from './components/Header/Header'
import ProductGrid from './components/ProductGrid/ProductGrid'
import Cart from './components/Cart/Cart'
import OrderHistory from './components/OrderHistory/OrderHistory'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [categories, setCategories] = useState([])
  const [user, setUser] = useState(null)
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ name: '', phone: '', password: '' })
  const [authError, setAuthError] = useState('')
  const [orderError, setOrderError] = useState('')
  const [orderSuccess, setOrderSuccess] = useState('')
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)

  const getAuthHeaders = () => {
    const token = localStorage.getItem('elyon_token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem('elyon_token')
    if (!token) return

    try {
      const res = await axios.get('http://localhost:5000/api/me', {
        headers: getAuthHeaders(),
      })
      setUser(res.data)
    } catch {
      localStorage.removeItem('elyon_token')
      setUser(null)
    }
  }

  const fetchOrders = async () => {
    if (!user) return

    setOrdersLoading(true)
    try {
      const res = await axios.get('http://localhost:5000/api/orders', {
        headers: getAuthHeaders(),
      })
      setOrders(res.data)
    } catch (error) {
      console.log('Unable to fetch orders', error)
    } finally {
      setOrdersLoading(false)
    }
  }

  useEffect(() => {
    fetchCurrentUser()
  }, [])

  useEffect(() => {
    if (user) {
      fetchOrders()
    }
  }, [user])

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/products', {
        params: {
          search: searchQuery,
          category: selectedCategory,
        },
      })
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err))
  }, [searchQuery, selectedCategory])

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/products')
      .then((res) => {
        const uniqueCategories = Array.from(
          new Set(res.data.map((product) => product.category))
        )
        setCategories(uniqueCategories)
      })
      .catch((err) => console.log(err))
  }, [])

  const handleAuthInput = (field, value) => {
    setAuthForm({ ...authForm, [field]: value })
  }

  const handleAuthSubmit = async () => {
    setAuthError('')

    const url = authMode === 'login' ? '/api/auth/login' : '/api/auth/register'
    const payload = {
      phone: authForm.phone,
      password: authForm.password,
      ...(authMode === 'register' ? { name: authForm.name } : {}),
    }

    try {
      const res = await axios.post(`http://localhost:5000${url}`, payload)
      localStorage.setItem('elyon_token', res.data.token)
      setUser(res.data.user)
      setAuthForm({ name: '', phone: '', password: '' })
    } catch (error) {
      const message = error?.response?.data?.error || 'Unable to authenticate.'
      setAuthError(message)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('elyon_token')
    setUser(null)
    setOrders([])
  }

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  const checkout = async () => {
    setOrderError('')
    setOrderSuccess('')

    if (!user) {
      setOrderError('Please log in to place an order.')
      return
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0)
    const headers = getAuthHeaders()

    try {
      await Promise.all(
        cart.map((item) =>
          axios.post(
            'http://localhost:5000/api/orders',
            {
              productId: item.id,
              quantity: 1,
              total: item.price,
            },
            { headers }
          )
        )
      )

      let message = 'Hello Elyon Beauty, I want to order:%0A'
      cart.forEach((item) => {
        message += `- ${item.name} (KSh ${item.price})%0A`
      })
      message += `%0ATotal: KSh ${total}`

      setOrderSuccess('Order placed successfully! Redirecting to WhatsApp...')
      setCart([])

      window.open(
        `https://wa.me/254717079788?text=${message}`,
        '_blank'
      )
    } catch (error) {
      const message = error?.response?.data?.error || 'Unable to place order.'
      setOrderError(message)
    }
  }

  return (
    <div className="app">
      <Header
        user={user}
        authMode={authMode}
        setAuthMode={setAuthMode}
        authForm={authForm}
        handleAuthInput={handleAuthInput}
        handleAuthSubmit={handleAuthSubmit}
        handleLogout={handleLogout}
        authError={authError}
      />

      <ProductGrid
        products={products}
        categories={categories}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        addToCart={addToCart}
      />

      <Cart
        cart={cart}
        removeItem={removeItem}
        checkout={checkout}
        orderError={orderError}
        orderSuccess={orderSuccess}
      />

      {user && (
        <OrderHistory
          orders={orders}
          ordersLoading={ordersLoading}
        />
      )}
    </div>
  )
}

export default App
