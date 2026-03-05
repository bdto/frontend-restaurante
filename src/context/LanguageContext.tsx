import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Language } from '../types'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  es: {
    'app.name': 'FastFood',
    'nav.home': 'Inicio',
    'nav.orders': 'Mis Pedidos',
    'nav.login': 'Iniciar Sesion',
    'nav.register': 'Registrarse',
    'nav.logout': 'Cerrar Sesion',
    'nav.cart': 'Carrito',
    'hero.title': 'Tu comida favorita, al instante',
    'hero.subtitle': 'Pide hamburguesas, pizzas y mucho mas con entrega rapida',
    'hero.cta': 'Ver Menu',
    'categories.all': 'Todos',
    'categories.HAMBURGUESAS': 'Hamburguesas',
    'categories.PIZZAS': 'Pizzas',
    'categories.BEBIDAS': 'Bebidas',
    'categories.ACOMPANAMIENTOS': 'Acompanamientos',
    'product.add': 'Agregar al carrito',
    'product.unavailable': 'No disponible',
    'product.search': 'Buscar productos...',
    'product.empty': 'No se encontraron productos',
    'cart.title': 'Tu Carrito',
    'cart.empty': 'Tu carrito esta vacio',
    'cart.total': 'Total',
    'cart.checkout': 'Realizar Pedido',
    'cart.remove': 'Eliminar',
    'cart.continue': 'Seguir comprando',
    'order.title': 'Mis Pedidos',
    'order.empty': 'No tienes pedidos aun',
    'order.detail': 'Detalle del Pedido',
    'order.track': 'Seguir Pedido',
    'order.status': 'Estado',
    'order.total': 'Total',
    'order.date': 'Fecha',
    'order.quantity': 'Cantidad',
    'order.product': 'Producto',
    'order.id': 'Pedido #',
    'order.processing': 'Procesando pedidos...',
    'status.EN_PREPARACION': 'En Preparacion',
    'status.EN_CAMINO': 'En Camino',
    'status.ENTREGADO': 'Entregado',
    'auth.username': 'Nombre de usuario',
    'auth.email': 'Correo electronico',
    'auth.password': 'Contrasena',
    'auth.newPassword': 'Nueva contrasena',
    'auth.login': 'Iniciar Sesion',
    'auth.register': 'Registrarse',
    'auth.recover': 'Recuperar Contrasena',
    'auth.recover.title': 'Recuperar Contrasena',
    'auth.recover.submit': 'Actualizar Contrasena',
    'auth.recover.success': 'Contrasena actualizada exitosamente',
    'auth.noAccount': 'No tienes cuenta?',
    'auth.hasAccount': 'Ya tienes cuenta?',
    'auth.forgotPassword': 'Olvidaste tu contrasena?',
    'auth.backToLogin': 'Volver al login',
    'auth.welcome': 'Bienvenido',
    'loading': 'Cargando...',
    'error.generic': 'Ocurrio un error. Intenta de nuevo.',
    'footer.rights': 'Todos los derechos reservados.',
    'lang.es': 'Espanol',
    'lang.en': 'English',
    'lang.pt': 'Portugues',
  },
  en: {
    'app.name': 'FastFood',
    'nav.home': 'Home',
    'nav.orders': 'My Orders',
    'nav.login': 'Log In',
    'nav.register': 'Sign Up',
    'nav.logout': 'Log Out',
    'nav.cart': 'Cart',
    'hero.title': 'Your favorite food, instantly',
    'hero.subtitle': 'Order burgers, pizzas and more with fast delivery',
    'hero.cta': 'View Menu',
    'categories.all': 'All',
    'categories.HAMBURGUESAS': 'Burgers',
    'categories.PIZZAS': 'Pizzas',
    'categories.BEBIDAS': 'Drinks',
    'categories.ACOMPANAMIENTOS': 'Sides',
    'product.add': 'Add to cart',
    'product.unavailable': 'Unavailable',
    'product.search': 'Search products...',
    'product.empty': 'No products found',
    'cart.title': 'Your Cart',
    'cart.empty': 'Your cart is empty',
    'cart.total': 'Total',
    'cart.checkout': 'Place Order',
    'cart.remove': 'Remove',
    'cart.continue': 'Continue shopping',
    'order.title': 'My Orders',
    'order.empty': 'You have no orders yet',
    'order.detail': 'Order Detail',
    'order.track': 'Track Order',
    'order.status': 'Status',
    'order.total': 'Total',
    'order.date': 'Date',
    'order.quantity': 'Quantity',
    'order.product': 'Product',
    'order.id': 'Order #',
    'order.processing': 'Processing orders...',
    'status.EN_PREPARACION': 'Preparing',
    'status.EN_CAMINO': 'On the Way',
    'status.ENTREGADO': 'Delivered',
    'auth.username': 'Username',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.newPassword': 'New password',
    'auth.login': 'Log In',
    'auth.register': 'Sign Up',
    'auth.recover': 'Recover Password',
    'auth.recover.title': 'Recover Password',
    'auth.recover.submit': 'Update Password',
    'auth.recover.success': 'Password updated successfully',
    'auth.noAccount': "Don't have an account?",
    'auth.hasAccount': 'Already have an account?',
    'auth.forgotPassword': 'Forgot your password?',
    'auth.backToLogin': 'Back to login',
    'auth.welcome': 'Welcome',
    'loading': 'Loading...',
    'error.generic': 'An error occurred. Please try again.',
    'footer.rights': 'All rights reserved.',
    'lang.es': 'Spanish',
    'lang.en': 'English',
    'lang.pt': 'Portuguese',
  },
  pt: {
    'app.name': 'FastFood',
    'nav.home': 'Inicio',
    'nav.orders': 'Meus Pedidos',
    'nav.login': 'Entrar',
    'nav.register': 'Cadastrar',
    'nav.logout': 'Sair',
    'nav.cart': 'Carrinho',
    'hero.title': 'Sua comida favorita, na hora',
    'hero.subtitle': 'Peca hamburgueres, pizzas e muito mais com entrega rapida',
    'hero.cta': 'Ver Cardapio',
    'categories.all': 'Todos',
    'categories.HAMBURGUESAS': 'Hamburgueres',
    'categories.PIZZAS': 'Pizzas',
    'categories.BEBIDAS': 'Bebidas',
    'categories.ACOMPANAMIENTOS': 'Acompanhamentos',
    'product.add': 'Adicionar ao carrinho',
    'product.unavailable': 'Indisponivel',
    'product.search': 'Buscar produtos...',
    'product.empty': 'Nenhum produto encontrado',
    'cart.title': 'Seu Carrinho',
    'cart.empty': 'Seu carrinho esta vazio',
    'cart.total': 'Total',
    'cart.checkout': 'Fazer Pedido',
    'cart.remove': 'Remover',
    'cart.continue': 'Continuar comprando',
    'order.title': 'Meus Pedidos',
    'order.empty': 'Voce nao tem pedidos ainda',
    'order.detail': 'Detalhe do Pedido',
    'order.track': 'Rastrear Pedido',
    'order.status': 'Status',
    'order.total': 'Total',
    'order.date': 'Data',
    'order.quantity': 'Quantidade',
    'order.product': 'Produto',
    'order.id': 'Pedido #',
    'order.processing': 'Processando pedidos...',
    'status.EN_PREPARACION': 'Em Preparacao',
    'status.EN_CAMINO': 'A Caminho',
    'status.ENTREGADO': 'Entregue',
    'auth.username': 'Nome de usuario',
    'auth.email': 'Email',
    'auth.password': 'Senha',
    'auth.newPassword': 'Nova senha',
    'auth.login': 'Entrar',
    'auth.register': 'Cadastrar',
    'auth.recover': 'Recuperar Senha',
    'auth.recover.title': 'Recuperar Senha',
    'auth.recover.submit': 'Atualizar Senha',
    'auth.recover.success': 'Senha atualizada com sucesso',
    'auth.noAccount': 'Nao tem uma conta?',
    'auth.hasAccount': 'Ja tem uma conta?',
    'auth.forgotPassword': 'Esqueceu sua senha?',
    'auth.backToLogin': 'Voltar ao login',
    'auth.welcome': 'Bem-vindo',
    'loading': 'Carregando...',
    'error.generic': 'Ocorreu um erro. Tente novamente.',
    'footer.rights': 'Todos os direitos reservados.',
    'lang.es': 'Espanhol',
    'lang.en': 'Ingles',
    'lang.pt': 'Portugues',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('fastfood_lang')
    return (stored as Language) || 'es'
  })

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('fastfood_lang', lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
