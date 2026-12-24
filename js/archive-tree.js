(function () {
  'use strict'

  const TRIGGER_SELECTOR = '.archive-tree-trigger[data-shared-tooltip]'
  const GAP = 14
  const MARGIN = 8

  let tooltip
  let activeTrigger

  function getTooltip () {
    if (!tooltip) {
      tooltip = document.createElement('div')
      tooltip.id = 'archive-tree-tooltip'
      tooltip.className = 'archive-tree-tooltip'
      tooltip.setAttribute('role', 'tooltip')
      tooltip.hidden = true
      document.body.appendChild(tooltip)
    }
    return tooltip
  }

  function place (event) {
    const tip = getTooltip()
    const rect = tip.getBoundingClientRect()
    let left = event.clientX + GAP
    let top = event.clientY + GAP

    if (left + rect.width > window.innerWidth - MARGIN) {
      left = event.clientX - rect.width - GAP
    }
    if (top + rect.height > window.innerHeight - MARGIN) {
      top = event.clientY - rect.height - GAP
    }

    tip.style.left = Math.max(MARGIN, left) + 'px'
    tip.style.top = Math.max(MARGIN, top) + 'px'
  }

  function show (trigger, event) {
    if (activeTrigger !== trigger) {
      activeTrigger = trigger
      const tip = getTooltip()
      tip.textContent = trigger.dataset.sharedTooltip
      tip.hidden = false
    }
    place(event)
  }

  function hide () {
    if (!activeTrigger) return
    activeTrigger = null
    if (tooltip) tooltip.hidden = true
  }

  document.addEventListener('pointerover', function (event) {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
    const trigger = event.target.closest ? event.target.closest(TRIGGER_SELECTOR) : null
    if (trigger) show(trigger, event)
  })

  document.addEventListener('pointermove', function (event) {
    if (!activeTrigger) return
    const trigger = event.target.closest ? event.target.closest(TRIGGER_SELECTOR) : null
    if (trigger !== activeTrigger) {
      hide()
      return
    }
    place(event)
  })

  document.addEventListener('pointerout', function (event) {
    if (!activeTrigger) return
    if (event.relatedTarget && activeTrigger.contains(event.relatedTarget)) return
    hide()
  })

  window.addEventListener('scroll', hide, true)
  window.addEventListener('resize', hide)
  window.addEventListener('blur', hide)
})()
