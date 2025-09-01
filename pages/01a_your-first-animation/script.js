gsap.to('.card', {
    opacity: 1,
    scale: 1,
    rotation: 360,
    duration: 5,
    onComplete: () => {
        gsap.to('.card', {
            y: -20,
            yoyo: true,
            repeat: -1,
        })

    },
})