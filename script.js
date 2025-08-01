// Aguardar o DOM carregar
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navMenu.classList.toggle("active")
    })

    // Fechar menu mobile ao clicar em um link
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active")
        navMenu.classList.remove("active")
      })
    })
  }

  // Smooth scrolling para links de navegação
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Efeito de scroll no header
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header")
    if (header) {
      if (window.scrollY > 100) {
        header.style.background = "rgba(255, 255, 255, 0.98)"
        header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
      } else {
        header.style.background = "rgba(255, 255, 255, 0.95)"
        header.style.boxShadow = "none"
      }
    }
  })

  // Contadores animados
  function animateCounters() {
    const counters = document.querySelectorAll(".stat-number")

    counters.forEach((counter) => {
      const target = Number.parseInt(counter.getAttribute("data-target"))
      if (target && !counter.classList.contains("animated")) {
        counter.classList.add("animated")
        const increment = target / 100
        let current = 0

        const updateCounter = () => {
          if (current < target) {
            current += increment
            counter.textContent = Math.ceil(current)
            setTimeout(updateCounter, 20)
          } else {
            counter.textContent = target
          }
        }

        updateCounter()
      }
    })
  }

  // Intersection Observer para animações
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-on-scroll")

        // Disparar animação dos contadores quando a seção stats for visível
        if (entry.target.classList.contains("stats")) {
          animateCounters()
        }
      }
    })
  }, observerOptions)

  // Observar elementos para animação
  document.querySelectorAll(".product-card, .service-card, .contact-item, .stats").forEach((el) => {
    observer.observe(el)
  })

  // Funcionalidade de visualização rápida
  document.querySelectorAll(".btn-quick-view").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault()
      const productCard = btn.closest(".product-card")
      const productName = productCard.querySelector("h3").textContent

      showNotification("Visualização rápida: " + productName, "info")
    })
  })

  // Funcionalidade adicionar ao carrinho
  document.querySelectorAll(".btn-cart").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault()
      const productCard = btn.closest(".product-card")
      const productName = productCard.querySelector("h3").textContent

      // Estado de carregamento
      const originalText = btn.innerHTML
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adicionando...'
      btn.disabled = true

      // Simular chamada da API
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Adicionado!'
        btn.style.background = "#10b981"

        // Resetar botão após 2 segundos
        setTimeout(() => {
          btn.innerHTML = originalText
          btn.style.background = ""
          btn.disabled = false
        }, 2000)

        // Mostrar notificação
        showNotification(productName + " foi adicionado ao carrinho!", "success")
      }, 1000)
    })
  })

  // Manipulação do formulário de contato
  const contactForm = document.querySelector(".contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const submitBtn = e.target.querySelector('button[type="submit"]')
      const originalText = submitBtn.innerHTML

      // Validar campos
      const name = e.target.querySelector("#name").value.trim()
      const email = e.target.querySelector("#email").value.trim()
      const service = e.target.querySelector("#service").value
      const message = e.target.querySelector("#message").value.trim()

      if (!name || !email || !service || !message) {
        showNotification("Por favor, preencha todos os campos obrigatórios.", "error")
        return
      }

      // Estado de carregamento
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...'
      submitBtn.disabled = true

      // Simular envio do formulário
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Enviado!'
        submitBtn.style.background = "#10b981"

        // Resetar formulário
        e.target.reset()

        // Mostrar mensagem de sucesso
        showNotification("Mensagem enviada com sucesso! Entraremos em contato em breve.", "success")

        // Resetar botão
        setTimeout(() => {
          submitBtn.innerHTML = originalText
          submitBtn.style.background = ""
          submitBtn.disabled = false
        }, 3000)
      }, 2000)
    })
  }

  // Sistema de notificações
  function showNotification(message, type) {
    type = type || "info"

    const notification = document.createElement("div")
    notification.className = "notification notification-" + type

    // Definir cores baseadas no tipo
    let backgroundColor = "#6366f1" // info
    if (type === "success") backgroundColor = "#10b981"
    if (type === "error") backgroundColor = "#ef4444"
    if (type === "warning") backgroundColor = "#f59e0b"

    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${backgroundColor};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
            font-family: inherit;
        `

    const content = document.createElement("div")
    content.style.cssText = `
            display: flex;
            align-items: center;
            gap: 0.5rem;
        `

    const icon = document.createElement("i")
    icon.className =
      "fas fa-" +
      (type === "success"
        ? "check-circle"
        : type === "error"
          ? "exclamation-circle"
          : type === "warning"
            ? "exclamation-triangle"
            : "info-circle")

    const text = document.createElement("span")
    text.textContent = message
    text.style.flex = "1"

    const closeBtn = document.createElement("button")
    closeBtn.innerHTML = '<i class="fas fa-times"></i>'
    closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 0.25rem;
            border-radius: 4px;
            transition: background 0.3s ease;
            margin-left: 0.5rem;
        `

    closeBtn.addEventListener("mouseenter", function () {
      this.style.background = "rgba(255, 255, 255, 0.2)"
    })

    closeBtn.addEventListener("mouseleave", function () {
      this.style.background = "none"
    })

    content.appendChild(icon)
    content.appendChild(text)
    content.appendChild(closeBtn)
    notification.appendChild(content)

    document.body.appendChild(notification)

    // Animar entrada
    setTimeout(() => {
      notification.style.transform = "translateX(0)"
    }, 100)

    // Remover automaticamente após 5 segundos
    const autoRemove = setTimeout(() => {
      removeNotification(notification)
    }, 5000)

    // Fechar manualmente
    closeBtn.addEventListener("click", () => {
      clearTimeout(autoRemove)
      removeNotification(notification)
    })
  }

  function removeNotification(notification) {
    notification.style.transform = "translateX(400px)"
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification)
      }
    }, 300)
  }

  // Botões de solicitação de serviço
  document.querySelectorAll(".service-card .btn-primary").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault()
      const serviceCard = btn.closest(".service-card")
      const serviceName = serviceCard.querySelector("h3").textContent

      // Rolar para o formulário de contato
      const contactSection = document.querySelector("#contact")
      if (contactSection) {
        contactSection.scrollIntoView({
          behavior: "smooth",
        })
      }

      // Pré-preencher campo de serviço
      setTimeout(() => {
        const serviceSelect = document.querySelector("#service")
        const serviceOptions = {
          "Sites Responsivos": "website",
          "E-commerce": "ecommerce",
          "Apps Mobile": "mobile",
        }

        if (serviceSelect && serviceOptions[serviceName]) {
          serviceSelect.value = serviceOptions[serviceName]
          const event = new Event("change")
          serviceSelect.dispatchEvent(event)
        }

        showNotification("Formulário preparado para orçamento de " + serviceName, "info")
      }, 1000)
    })
  })

  // Efeito parallax para hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const parallaxElements = document.querySelectorAll(".floating-card")

    parallaxElements.forEach((element, index) => {
      const speed = 0.2 + index * 0.1
      const yPos = -(scrolled * speed)
      element.style.transform = "translateY(" + yPos + "px)"
    })
  })

  // Navegação por teclado
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      // Fechar menu mobile se estiver aberto
      if (hamburger && navMenu) {
        hamburger.classList.remove("active")
        navMenu.classList.remove("active")
      }

      // Fechar notificações
      document.querySelectorAll(".notification").forEach((notification) => {
        removeNotification(notification)
      })
    }
  })

  // Gerenciamento de foco para acessibilidade
  document.querySelectorAll(".btn, .nav-link, input, select, textarea").forEach((element) => {
    element.addEventListener("focus", function () {
      this.style.outline = "2px solid #6366f1"
      this.style.outlineOffset = "2px"
    })

    element.addEventListener("blur", function () {
      this.style.outline = "none"
    })
  })

  // Lazy loading para imagens (se suportado)
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target
          if (img.dataset.src) {
            img.src = img.dataset.src
          }
          img.classList.remove("loading")
          imageObserver.unobserve(img)
        }
      })
    })

    document.querySelectorAll("img").forEach((img) => {
      imageObserver.observe(img)
    })
  }

  // Adicionar animação de carregamento aos elementos
  const elementsToAnimate = document.querySelectorAll(".product-card, .service-card")
  elementsToAnimate.forEach((el, index) => {
    el.style.animationDelay = index * 0.1 + "s"
  })

  // Filtro de produtos (funcionalidade adicional)
  window.filterProducts = (category) => {
    const products = document.querySelectorAll(".product-card")

    products.forEach((product) => {
      if (category === "all" || product.dataset.category === category) {
        product.style.display = "block"
        product.style.animation = "fadeInUp 0.5s ease forwards"
      } else {
        product.style.display = "none"
      }
    })
  }

  // Funcionalidade de busca de produtos
  window.searchProducts = (searchTerm) => {
    const products = document.querySelectorAll(".product-card")
    const term = searchTerm.toLowerCase()

    products.forEach((product) => {
      const productName = product.querySelector("h3").textContent.toLowerCase()
      const productInfo = product.querySelector(".product-info p")
        ? product.querySelector(".product-info p").textContent.toLowerCase()
        : ""

      if (productName.includes(term) || productInfo.includes(term) || term === "") {
        product.style.display = "block"
        product.style.animation = "fadeInUp 0.5s ease forwards"
      } else {
        product.style.display = "none"
      }
    })
  }

  // Carrinho de compras simples
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  function addToCart(productName, productPrice) {
    const existingItem = cart.find((item) => item.name === productName)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({
        name: productName,
        price: productPrice,
        quantity: 1,
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    updateCartCount()
  }

  function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
    const cartCountElement = document.querySelector(".cart-count")
    if (cartCountElement) {
      cartCountElement.textContent = cartCount
    }
  }

  // Atualizar contador do carrinho na inicialização
  updateCartCount()

  // Funcionalidade de newsletter (se houver)
  const newsletterForm = document.querySelector(".newsletter-form")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault()
      const email = this.querySelector('input[type="email"]').value

      if (email) {
        showNotification("Obrigado por se inscrever na nossa newsletter!", "success")
        this.reset()
      } else {
        showNotification("Por favor, insira um email válido.", "error")
      }
    })
  }

  // Funcionalidade de FAQ (se houver)
  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", function () {
      const answer = this.nextElementSibling
      const isOpen = answer.style.display === "block"

      // Fechar todas as outras respostas
      document.querySelectorAll(".faq-answer").forEach((ans) => {
        ans.style.display = "none"
      })

      // Abrir/fechar a resposta clicada
      answer.style.display = isOpen ? "none" : "block"
    })
  })

  // Funcionalidade de avaliação de produtos
  document.querySelectorAll(".rating-stars").forEach((ratingContainer) => {
    const stars = ratingContainer.querySelectorAll(".star")

    stars.forEach((star, index) => {
      star.addEventListener("click", () => {
        const rating = index + 1

        // Atualizar visual das estrelas
        stars.forEach((s, i) => {
          if (i < rating) {
            s.classList.add("active")
          } else {
            s.classList.remove("active")
          }
        })

        showNotification("Obrigado pela sua avaliação: " + rating + " estrelas!", "success")
      })
    })
  })

  // Funcionalidade de comparação de produtos
  const compareList = []

  window.addToCompare = (productId) => {
    if (compareList.length >= 3) {
      showNotification("Você pode comparar no máximo 3 produtos.", "warning")
      return
    }

    if (!compareList.includes(productId)) {
      compareList.push(productId)
      showNotification("Produto adicionado à comparação.", "success")
    } else {
      showNotification("Este produto já está na comparação.", "info")
    }
  }

  // Funcionalidade de wishlist
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || []

  window.toggleWishlist = (productId) => {
    const index = wishlist.indexOf(productId)

    if (index > -1) {
      wishlist.splice(index, 1)
      showNotification("Produto removido da lista de desejos.", "info")
    } else {
      wishlist.push(productId)
      showNotification("Produto adicionado à lista de desejos.", "success")
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist))
  }

  // Mostrar notificação de boas-vindas
  setTimeout(() => {
    showNotification("Bem-vindo à TechStore Pro! Explore nossos produtos e serviços.", "info")
  }, 2000)

  // Expor funções globalmente para uso externo
  window.showNotification = showNotification
  window.addToCart = addToCart

  console.log("TechStore Pro - Site carregado com sucesso!")
})

// Funcionalidades adicionais que podem ser chamadas externamente
window.TechStore = {
  showNotification: (message, type) => {
    if (window.showNotification) {
      window.showNotification(message, type)
    }
  },

  filterProducts: (category) => {
    if (window.filterProducts) {
      window.filterProducts(category)
    }
  },

  searchProducts: (term) => {
    if (window.searchProducts) {
      window.searchProducts(term)
    }
  },
}
