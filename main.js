import './style.css'

// Add scroll effect on navbar
const navbar = document.querySelector('.navbar')

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled')
  } else {
    navbar.classList.remove('scrolled')
  }
})

// Add some subtle entrance animations for feature cards
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1'
      entry.target.style.transform = 'translateY(0)'
    }
  })
}, observerOptions)

const cards = document.querySelectorAll('.card')
cards.forEach((card, index) => {
  card.style.opacity = '0'
  card.style.transform = 'translateY(30px)'
  card.style.transition = `opacity 0.6s ease-out ${index * 0.2}s, transform 0.6s ease-out ${index * 0.2}s`
  observer.observe(card)
})

const galleryItems = document.querySelectorAll('.gallery-item')
galleryItems.forEach((item, index) => {
  item.style.opacity = '0'
  item.style.transform = 'scale(0.95)'
  item.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`
  observer.observe(item)
})
