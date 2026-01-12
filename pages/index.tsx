import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../styles/Home.module.css'

interface Product {
  id: number
  name: string
  price: number
  description: string
  image: string
  category: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Classic Aviator',
    price: 29.99,
    description: 'Timeless aviator style with UV400 protection',
    image: '🕶️',
    category: 'Aviator'
  },
  {
    id: 2,
    name: 'Retro Round',
    price: 24.99,
    description: 'Vintage-inspired round frames for a classic look',
    image: '🕶️',
    category: 'Round'
  },
  {
    id: 3,
    name: 'Sport Performance',
    price: 34.99,
    description: 'Lightweight and durable for active lifestyles',
    image: '🕶️',
    category: 'Sport'
  },
  {
    id: 4,
    name: 'Cat Eye Chic',
    price: 27.99,
    description: 'Stylish cat eye design with modern flair',
    image: '🕶️',
    category: 'Cat Eye'
  },
  {
    id: 5,
    name: 'Wayfarer Classic',
    price: 32.99,
    description: 'Iconic wayfarer style for everyday wear',
    image: '🕶️',
    category: 'Wayfarer'
  },
  {
    id: 6,
    name: 'Oversized Glam',
    price: 26.99,
    description: 'Make a statement with these bold oversized frames',
    image: '🕶️',
    category: 'Oversized'
  }
]

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>Affordable Sunglasses - Quality Eyewear for Everyone</title>
        <meta name="description" content="Shop affordable, stylish sunglasses with UV protection. Quality eyewear at unbeatable prices." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className={styles.header}>
        <div className={styles.logo}>
          <h1>☀️ Affordable Sunglasses</h1>
        </div>
        <nav className={styles.nav}>
          <a href="#products">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h2 className={styles.heroTitle}>Premium Sunglasses at Affordable Prices</h2>
          <p className={styles.heroDescription}>
            Protect your eyes in style without breaking the bank. All our sunglasses feature UV400 protection.
          </p>
          <button className={styles.ctaButton}>Shop Now</button>
        </section>

        <section id="products" className={styles.productsSection}>
          <h2 className={styles.sectionTitle}>Featured Collection</h2>
          <div className={styles.productGrid}>
            {products.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImage}>{product.image}</div>
                <div className={styles.productInfo}>
                  <span className={styles.productCategory}>{product.category}</span>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productDescription}>{product.description}</p>
                  <div className={styles.productFooter}>
                    <span className={styles.productPrice}>${product.price}</span>
                    <button className={styles.addToCartButton}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.features}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🚚</div>
            <h3>Free Shipping</h3>
            <p>On orders over $50</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🔒</div>
            <h3>Secure Payment</h3>
            <p>100% secure transactions</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>↩️</div>
            <h3>Easy Returns</h3>
            <p>30-day return policy</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>☀️</div>
            <h3>UV Protection</h3>
            <p>All products UV400 certified</p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>&copy; 2026 Affordable Sunglasses. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Home
