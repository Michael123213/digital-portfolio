gsap.registerPlugin(ScrollTrigger)

const intro = document.getElementById('intro')
const main = document.getElementById('site-main')
const introLetters = [...document.querySelectorAll('.intro-word span')]
const body = document.body

if (main) {
  main.classList.add('is-prep')
}

function runIntro() {
  const introWord = document.querySelector('.intro-word')

  introLetters.forEach((letter, index) => {
    setTimeout(() => letter.classList.add('is-on'), index * 140)
  })

  setTimeout(() => {
    if (introWord) introWord.classList.add('is-sweep')
  }, 1300)

  const total = 140 * introLetters.length + 1650
  setTimeout(() => {
    main.classList.remove('is-hidden')
    requestAnimationFrame(() => {
      main.classList.remove('is-prep')
    })

    intro.classList.add('is-exit')
    runHeroReveal()
    setTimeout(() => intro.remove(), 1180)
  }, total)
}

function runHeroReveal() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.fromTo('.hero-atmosphere', { opacity: 0 }, { opacity: 1, duration: 1.55 })
    .fromTo('.hero-badge', {
      opacity: 0,
      y: 18,
      filter: 'blur(8px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.92
    }, '-=0.5')
    .fromTo('.hero-name', {
      opacity: 0,
      y: 34,
      filter: 'blur(18px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      onStart: () => body.classList.add('hero-ready')
    }, '-=0.12')
    .fromTo('.hero-role', {
      opacity: 0,
      y: 20,
      filter: 'blur(10px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.9
    }, '-=0.28')
    .fromTo('.hero-support', {
      opacity: 0,
      y: 20,
      filter: 'blur(10px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.02
    }, '-=0.3')
    .fromTo('.hero-actions', {
      opacity: 0,
      y: 20,
      filter: 'blur(8px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.95
    }, '-=0.22')
}

function setupHeroParallax() {
  gsap.to('.orb-blue', {
    y: 70,
    x: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  })

  gsap.to('.orb-purple', {
    y: -40,
    x: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  })

  gsap.to('.hero-content', {
    y: -26,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  })
}

function setupToneShifts() {
  const sections = [
    { id: '#hero', tone: 'hero' },
    { id: '#highlights', tone: 'highlights' },
    { id: '#featured-projects', tone: 'featured' },
    { id: '#project-archive', tone: 'archive' },
    { id: '#capabilities', tone: 'capabilities' },
    { id: '#experience', tone: 'experience' },
    { id: '#technical-skills', tone: 'skills' },
    { id: '#about', tone: 'about' },
    { id: '#leadership-awards', tone: 'awards' },
    { id: '#contact', tone: 'contact' }
  ]

  sections.forEach(({ id, tone }) => {
    ScrollTrigger.create({
      trigger: id,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => body.setAttribute('data-tone', tone),
      onEnterBack: () => body.setAttribute('data-tone', tone)
    })
  })
}

function setupMagneticButtons() {
  const buttons = document.querySelectorAll('.btn')
  buttons.forEach((button) => {
    button.addEventListener('mousemove', (event) => {
      const rect = button.getBoundingClientRect()
      const x = event.clientX - rect.left - rect.width / 2
      const y = event.clientY - rect.top - rect.height / 2

      gsap.to(button, {
        x: x * 0.12,
        y: y * 0.22,
        duration: 0.22,
        ease: 'power2.out'
      })
    })

    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.35,
        ease: 'power3.out'
      })
    })
  })
}

function initConstellation(canvas, { density = 90, lines = true, meteors = false } = {}) {
  const ctx = canvas.getContext('2d')
  let width = canvas.clientWidth
  let height = canvas.clientHeight

  const setSize = () => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = width * window.devicePixelRatio
    canvas.height = height * window.devicePixelRatio
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
  }

  setSize()
  window.addEventListener('resize', setSize)

  const stars = Array.from({ length: density }).map(() => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.15 + 0.18,
    alpha: Math.random() * 0.3 + 0.06,
    drift: (Math.random() - 0.5) * 0.025
  }))

  let meteor = null
  const spawnMeteor = () => ({
    x: Math.random() * width * 0.7,
    y: Math.random() * height * 0.45,
    vx: 2.8 + Math.random() * 2,
    vy: 1.4 + Math.random() * 1.5,
    life: 1
  })

  function draw() {
    ctx.clearRect(0, 0, width, height)

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i]
      s.y += s.drift
      if (s.y < 0) s.y = height
      if (s.y > height) s.y = 0

      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(214,230,255,${s.alpha})`
      ctx.fill()
    }

    if (lines) {
      for (let i = 0; i < stars.length; i += 8) {
        const a = stars[i]
        const b = stars[(i + 3) % stars.length]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const dist = Math.hypot(dx, dy)
        if (dist < 180) {
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = 'rgba(132,161,204,0.055)'
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
    }

    if (meteors) {
      if (!meteor && Math.random() < 0.0022) meteor = spawnMeteor()
      if (meteor) {
        meteor.x += meteor.vx
        meteor.y += meteor.vy
        meteor.life -= 0.012

        const tail = 90
        const gx = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - tail, meteor.y - tail * 0.5)
        gx.addColorStop(0, `rgba(202,221,248,${Math.max(meteor.life, 0)})`)
        gx.addColorStop(1, 'rgba(202,221,248,0)')

        ctx.beginPath()
        ctx.moveTo(meteor.x, meteor.y)
        ctx.lineTo(meteor.x - tail, meteor.y - tail * 0.5)
        ctx.strokeStyle = gx
        ctx.lineWidth = 1.3
        ctx.stroke()

        if (meteor.life <= 0 || meteor.x > width + 120 || meteor.y > height + 120) meteor = null
      }
    }

    requestAnimationFrame(draw)
  }

  draw()
}

function setupSectionReveals() {
  gsap.utils.toArray('.reveal').forEach((el) => {
    if (el.closest('#hero')) return

    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          ease: 'power3.out'
        })
      }
    })
  })
}

function setupMonogramScroll() {
  const monogram = document.getElementById('hero-monogram')
  if (!monogram) return

  gsap.to(monogram, {
    y: -90,
    scale: 0.68,
    opacity: 0.42,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'bottom bottom',
      endTrigger: '#highlights',
      end: 'top center',
      scrub: true
    }
  })
}

let featuredHorizontalCleanup = null
let featuredIntersectionCleanup = null
const FEATURED_MOBILE_QUERY = '(max-width: 980px)'

function isFeaturedDesktop() {
  return !window.matchMedia(FEATURED_MOBILE_QUERY).matches
}

function getFeaturedDistance(scrollContainer) {
  return Math.max(scrollContainer.scrollWidth - scrollContainer.clientWidth, 0)
}

function refreshFeaturedAfterImagesLoad() {
  const section = document.getElementById('featured-projects')
  if (!section) return

  const images = Array.from(section.querySelectorAll('img'))

  const runRefresh = () => {
    setupFeaturedHorizontal()
    ScrollTrigger.refresh()
  }

  if (!images.length) {
    requestAnimationFrame(runRefresh)
    return
  }

  const pending = images.filter((img) => !img.complete)
  if (!pending.length) {
    requestAnimationFrame(runRefresh)
    return
  }

  let remaining = pending.length
  const done = () => {
    remaining -= 1
    if (remaining <= 0) {
      runRefresh()
    }
  }

  pending.forEach((img) => {
    img.addEventListener('load', done, { once: true })
    img.addEventListener('error', done, { once: true })
  })

  setTimeout(runRefresh, 1800)
}

function setupFeaturedHorizontal() {
  const section = document.getElementById('featured-projects')
  const scrollContainer = section?.querySelector('.featured-wrap')
  if (!section || !scrollContainer) return

  if (featuredHorizontalCleanup) {
    featuredHorizontalCleanup()
    featuredHorizontalCleanup = null
  }

  if (featuredIntersectionCleanup) {
    featuredIntersectionCleanup()
    featuredIntersectionCleanup = null
  }

  if (!isFeaturedDesktop()) {
    scrollContainer.scrollLeft = 0
    section.removeAttribute('data-featured-lock')
    return
  }

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

  let inView = false

  const observer = new IntersectionObserver(
    (entries) => {
      inView = entries.some((entry) => entry.isIntersecting)
    },
    { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }
  )

  observer.observe(section)
  featuredIntersectionCleanup = () => observer.disconnect()

  const isLockRange = () => {
    const rect = section.getBoundingClientRect()
    return rect.top <= 0 && rect.bottom >= window.innerHeight
  }

  const handleWheel = (event) => {
    if (!isFeaturedDesktop() || !inView) {
      section.removeAttribute('data-featured-lock')
      return
    }

    const maxScroll = getFeaturedDistance(scrollContainer)
    if (maxScroll <= 0) {
      section.removeAttribute('data-featured-lock')
      return
    }

    const shouldLock = isLockRange()
    if (!shouldLock) {
      section.removeAttribute('data-featured-lock')
      return
    }

    const directionDown = event.deltaY > 0
    const directionUp = event.deltaY < 0
    const current = scrollContainer.scrollLeft
    const atStart = current <= 0
    const atEnd = current >= maxScroll - 1

    if ((atStart && directionUp) || (atEnd && directionDown)) {
      section.removeAttribute('data-featured-lock')
      return
    }

    section.setAttribute('data-featured-lock', 'active')
    event.preventDefault()

    const next = clamp(current + event.deltaY * 2, 0, maxScroll)
    scrollContainer.scrollLeft = next
  }

  window.addEventListener('wheel', handleWheel, { passive: false })

  featuredHorizontalCleanup = () => {
    window.removeEventListener('wheel', handleWheel)
    section.removeAttribute('data-featured-lock')
  }

  requestAnimationFrame(() => {
    if (getFeaturedDistance(scrollContainer) <= 0) {
      section.removeAttribute('data-featured-lock')
    }
  })
}

function boot() {
  body.setAttribute('data-tone', 'hero')

  document.querySelectorAll('[data-constellation]').forEach((canvas) => {
    const type = canvas.dataset.constellation
    if (type === 'intro') {
      initConstellation(canvas, { density: 80, lines: true, meteors: false })
    } else {
      initConstellation(canvas, { density: 92, lines: true, meteors: true })
    }
  })

  setupSectionReveals()
  setupMonogramScroll()
  setupHeroParallax()
  setupFeaturedHorizontal()
  setupToneShifts()
  setupMagneticButtons()
  ScrollTrigger.refresh()
  refreshFeaturedAfterImagesLoad()

  let resizeRaf = null
  window.addEventListener('resize', () => {
    if (resizeRaf) cancelAnimationFrame(resizeRaf)
    resizeRaf = requestAnimationFrame(() => {
      setupFeaturedHorizontal()
      ScrollTrigger.refresh()
    })
  })

  runIntro()
}

window.addEventListener('load', boot)
