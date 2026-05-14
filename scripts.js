const accordeon = () => {
    const accordeonContainer = document.querySelector('.imagesContainer')
    const images = document.querySelectorAll('.imageCard')

    accordeonContainer.style.setProperty('--total-images', images.length)

    accordeonContainer.addEventListener('click', (event) => {
        const clickedImage = event.target.closest('.imageCard')

        if (!clickedImage || clickedImage.classList.contains('active')) return

        images.forEach((imageCard) => {
            imageCard.classList.remove('active')
        })

        clickedImage.classList.add('active')
    })
}

document.addEventListener('DOMContentLoaded', accordeon)
