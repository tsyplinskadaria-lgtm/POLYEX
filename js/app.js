(() => {
    "use strict";
    document.addEventListener("DOMContentLoaded", (function() {
        document.querySelectorAll(".password-change__input").forEach((wrapper => {
            let input = wrapper.querySelector("input");
            let showBtn = wrapper.querySelector(".show");
            let hideBtn = wrapper.querySelector(".hide");
            if (!input || !showBtn || !hideBtn) return;
            input.type = "password";
            showBtn.style.display = "none";
            hideBtn.style.display = "inline";
            showBtn.addEventListener("click", (function() {
                input.type = "password";
                showBtn.style.display = "none";
                hideBtn.style.display = "inline";
            }));
            hideBtn.addEventListener("click", (function() {
                input.type = "text";
                hideBtn.style.display = "none";
                showBtn.style.display = "inline";
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const headers = document.querySelectorAll(".history-order__header");
        headers.forEach((header => {
            const arrow = header.querySelector(".history-order__arrow img");
            header.style.background = "#F5F5F5";
            header.style.transition = "background 0.6s ease";
            arrow.style.transition = "transform 0.3s ease";
            header.addEventListener("click", (function() {
                const content = this.nextElementSibling;
                const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";
                if (isOpen) {
                    content.style.maxHeight = "0";
                    header.style.background = "#F5F5F5";
                    arrow.style.transform = "rotate(0deg)";
                } else {
                    content.style.maxHeight = content.scrollHeight + "px";
                    header.style.background = "transparent";
                    arrow.style.transform = "rotate(180deg)";
                }
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const searchButton = document.querySelector(".menu__search-button");
        const searchWrapper = document.querySelector(".menu__search");
        const inputField = document.querySelector(".menu-search__input");
        const overlay = document.querySelector(".overlay3");
        searchButton.addEventListener("click", (function() {
            searchWrapper.classList.toggle("active");
            overlay.classList.toggle("active");
            document.body.classList.toggle("no-scroll");
            if (searchWrapper.classList.contains("active")) inputField.focus();
        }));
        document.addEventListener("click", (function(event) {
            if (!searchWrapper.contains(event.target) && !overlay.contains(event.target)) {
                searchWrapper.classList.remove("active");
                overlay.classList.remove("active");
                document.body.classList.remove("no-scroll");
            }
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const currentPage = window.location.pathname;
        if (!currentPage.includes("contacts-page.html")) {
            const scrollButton = document.querySelector(".scroll-to-top");
            window.addEventListener("scroll", (function() {
                if (window.scrollY > 500) scrollButton.classList.add("show"); else scrollButton.classList.remove("show");
            }));
            scrollButton.addEventListener("click", (function() {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }));
        }
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const openBurger = document.querySelector(".burger-menu");
        const closeBurger = document.querySelector(".close-burger");
        const menuList = document.querySelector(".menu__list");
        const menuItems = document.querySelectorAll(".menu__list a");
        const body = document.body;
        const overlay = document.createElement("div");
        overlay.classList.add("menu-overlay");
        document.body.appendChild(overlay);
        function closeMenu() {
            menuList.classList.remove("active");
            body.classList.remove("no-scroll");
            overlay.classList.remove("visible");
        }
        openBurger.addEventListener("click", (function() {
            menuList.classList.add("active");
            body.classList.add("no-scroll");
            overlay.classList.add("visible");
        }));
        closeBurger.addEventListener("click", closeMenu);
        overlay.addEventListener("click", closeMenu);
        menuItems.forEach((item => {
            item.addEventListener("click", (function(e) {
                if (e.target.tagName.toLowerCase() !== "img") closeMenu();
            }));
        }));
    }));
    const menuLinks = document.querySelectorAll(".menu__link-list");
    menuLinks.forEach((link => {
        link.addEventListener("click", (function(e) {
            e.preventDefault();
            const menuItem = this.closest(".menu__item");
            if (menuItem.classList.contains("open")) menuItem.classList.remove("open"); else menuItem.classList.add("open");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        document.querySelectorAll(".card__option").forEach((button => {
            button.addEventListener("click", (() => {
                button.parentElement.querySelectorAll(".card__option").forEach((btn => btn.classList.remove("active")));
                button.classList.add("active");
            }));
        }));
        document.querySelectorAll(".card__counter-btn").forEach((button => {
            button.addEventListener("click", (() => {
                const counterValue = button.parentElement.querySelector(".card__counter-value");
                let value = parseInt(counterValue.textContent);
                if (button.getAttribute("data-action") === "increment") value++; else if (button.getAttribute("data-action") === "decrement" && value > 1) value--;
                counterValue.textContent = value;
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        document.querySelectorAll(".card__description-content").forEach((content => {
            content.style.maxHeight = content.scrollHeight + "px";
        }));
        document.querySelectorAll(".card__toggle").forEach((toggle => {
            toggle.classList.add("open");
            toggle.textContent = "-";
        }));
        document.querySelectorAll(".card__description-header").forEach((header => {
            header.addEventListener("click", (() => {
                const content = header.nextElementSibling;
                const toggle = header.querySelector(".card__toggle");
                if (content.style.maxHeight && content.style.maxHeight !== "0px") {
                    content.style.maxHeight = "0px";
                    toggle.classList.remove("open");
                    toggle.textContent = "+";
                } else {
                    content.style.maxHeight = content.scrollHeight + "px";
                    toggle.classList.add("open");
                    toggle.textContent = "-";
                }
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const stars = document.querySelectorAll(".star-icon");
        if (stars.length === 0) return;
        stars.forEach((star => {
            star.addEventListener("click", (e => {
                const clickedIndex = parseInt(e.target.dataset.index);
                stars.forEach(((star, index) => {
                    if (index < clickedIndex) star.src = "./img/card/star-bold.svg"; else star.src = "./img/card/star-light.svg";
                }));
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        document.querySelectorAll(".slider").forEach((slider => {
            const slides = slider.querySelector(".slides");
            const images = slider.querySelectorAll(".slide");
            const prev = slider.querySelector(".prev");
            const next = slider.querySelector(".next");
            const dotsContainer = slider.querySelector(".dots");
            let index = 0;
            let startX = 0;
            let endX = 0;
            function updateButtons() {
                if (index === 0) {
                    prev.classList.add("disabled");
                    prev.style.color = "#E5E5E5";
                    prev.style.backgroundColor = "transparent";
                } else {
                    prev.classList.remove("disabled");
                    prev.style.color = "";
                    prev.style.backgroundColor = "";
                }
                if (index === images.length - 1) {
                    next.classList.add("disabled");
                    next.style.color = "#E5E5E5";
                    next.style.backgroundColor = "transparent";
                } else {
                    next.classList.remove("disabled");
                    next.style.color = "";
                    next.style.backgroundColor = "";
                }
            }
            function moveToSlide(slideIndex) {
                index = slideIndex;
                slides.style.transform = `translateX(-${index * 100}%)`;
                updateDots();
                updateButtons();
            }
            for (let i = 0; i < images.length; i++) {
                const dot = document.createElement("div");
                dot.classList.add("dot");
                if (i === 0) dot.classList.add("active");
                dot.addEventListener("click", (() => moveToSlide(i)));
                dotsContainer.appendChild(dot);
            }
            const dots = slider.querySelectorAll(".dot");
            function updateDots() {
                dots.forEach((dot => dot.classList.remove("active")));
                dots[index].classList.add("active");
            }
            prev.addEventListener("click", (() => {
                if (index > 0) moveToSlide(index - 1);
            }));
            next.addEventListener("click", (() => {
                if (index < images.length - 1) moveToSlide(index + 1);
            }));
            slides.addEventListener("touchstart", (e => {
                startX = e.touches[0].clientX;
            }));
            slides.addEventListener("touchend", (e => {
                endX = e.changedTouches[0].clientX;
                handleSwipe();
            }));
            function handleSwipe() {
                if (startX - endX > 50 && index < images.length - 1) moveToSlide(index + 1); else if (endX - startX > 50 && index > 0) moveToSlide(index - 1);
            }
            updateButtons();
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const sliders = document.querySelectorAll(".goods-slider");
        sliders.forEach((slider => {
            const prevButton = slider.querySelector(".btn-prev");
            const nextButton = slider.querySelector(".btn-next");
            const sliderBlocks = slider.querySelector(".goods-slider__blocks");
            const itemWidth = slider.querySelector(".content__block").offsetWidth + 20;
            const checkButtons = () => {
                prevButton.classList.toggle("disabled", sliderBlocks.scrollLeft === 0);
                nextButton.classList.toggle("disabled", sliderBlocks.scrollLeft + sliderBlocks.clientWidth >= sliderBlocks.scrollWidth);
            };
            const scrollSlider = direction => {
                const newScroll = direction === "next" ? sliderBlocks.scrollLeft + itemWidth : sliderBlocks.scrollLeft - itemWidth;
                sliderBlocks.scrollTo({
                    left: newScroll,
                    behavior: "smooth"
                });
                setTimeout(checkButtons, 300);
            };
            prevButton.addEventListener("click", (() => {
                if (!prevButton.classList.contains("disabled")) scrollSlider("prev");
            }));
            nextButton.addEventListener("click", (() => {
                if (!nextButton.classList.contains("disabled")) scrollSlider("next");
            }));
            checkButtons();
            sliderBlocks.addEventListener("scroll", checkButtons);
            window.addEventListener("resize", checkButtons);
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const filterTitles = document.querySelectorAll(".filter-sidebar__title");
        filterTitles.forEach((title => {
            const labelGroup = title.nextElementSibling;
            const arrowImg = title.querySelector("img");
            title.addEventListener("click", (function() {
                if (labelGroup.classList.contains("active")) {
                    labelGroup.style.maxHeight = labelGroup.scrollHeight + "px";
                    setTimeout((() => {
                        labelGroup.classList.remove("active");
                        labelGroup.style.maxHeight = "0px";
                        arrowImg.style.transform = "rotate(0deg)";
                    }), 10);
                } else {
                    labelGroup.classList.add("active");
                    labelGroup.style.maxHeight = labelGroup.scrollHeight + "px";
                    arrowImg.style.transform = "rotate(180deg)";
                }
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const filterBtn = document.querySelector(".filter__top-btn");
        const filterSidebar = document.querySelector(".filter-sidebar");
        const closeBtn = document.querySelector(".filter-sidebar__close");
        const overlay = document.querySelector(".overlay1");
        const body = document.body;
        if (!filterBtn || !filterSidebar || !closeBtn || !overlay) {
            console.warn("Не знайдено необхідних елементів для фільтра.");
            return;
        }
        function openFilter() {
            filterSidebar.classList.add("active");
            overlay.classList.add("active");
            body.classList.add("no-scroll");
        }
        function closeFilter() {
            filterSidebar.classList.remove("active");
            overlay.classList.remove("active");
            body.classList.remove("no-scroll");
        }
        filterBtn.addEventListener("click", openFilter);
        closeBtn.addEventListener("click", closeFilter);
        overlay.addEventListener("click", closeFilter);
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const paginationList = document.querySelector(".pagination__list");
        const prevButton = document.querySelector(".pagination__button--prev");
        const nextButton = document.querySelector(".pagination__button--next");
        if (!paginationList || !prevButton || !nextButton) {
            console.warn("Не знайдено елементи для пагінації.");
            return;
        }
        const totalPages = 12;
        let activeIndex = 0;
        function renderPagination() {
            paginationList.innerHTML = "";
            const screenWidth = window.innerWidth;
            const isMobile = screenWidth <= 576;
            const isMediumScreen = screenWidth <= 756;
            const visiblePages = isMobile ? 2 : isMediumScreen ? 3 : 5;
            const halfVisible = Math.floor(visiblePages / 2);
            let start = activeIndex - halfVisible;
            let end = activeIndex + halfVisible;
            if (start < 0) {
                start = 0;
                end = Math.min(visiblePages - 1, totalPages - 1);
            }
            if (end >= totalPages) {
                end = totalPages - 1;
                start = Math.max(0, totalPages - visiblePages);
            }
            if (start > 0) {
                createPageLink(1);
                if (start > 1) createDots();
            }
            for (let i = start; i <= end; i++) createPageLink(i + 1, i === activeIndex);
            if (end < totalPages - 1) {
                if (end < totalPages - 2) createDots();
                createPageLink(totalPages);
            }
            prevButton.disabled = activeIndex === 0;
            nextButton.disabled = activeIndex === totalPages - 1;
        }
        function createPageLink(page, isActive = false) {
            const li = document.createElement("li");
            const link = document.createElement("a");
            link.href = `?page=${page}`;
            link.textContent = page;
            link.classList.add("pagination__link");
            if (isActive) link.classList.add("pagination__link--active");
            li.appendChild(link);
            paginationList.appendChild(li);
        }
        function createDots() {
            const li = document.createElement("li");
            li.classList.add("pagination__dots");
            li.textContent = "...";
            paginationList.appendChild(li);
        }
        prevButton.addEventListener("click", (() => {
            if (activeIndex > 0) {
                activeIndex--;
                renderPagination();
            }
        }));
        nextButton.addEventListener("click", (() => {
            if (activeIndex < totalPages - 1) {
                activeIndex++;
                renderPagination();
            }
        }));
        window.addEventListener("resize", renderPagination);
        renderPagination();
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const minThumb = document.querySelector(".range-slider__thumb--min");
        const maxThumb = document.querySelector(".range-slider__thumb--max");
        const track = document.querySelector(".range-slider__track");
        const minInput = document.querySelector(".range-slider__input--min");
        const maxInput = document.querySelector(".range-slider__input--max");
        if (!minThumb || !maxThumb || !track || !minInput || !maxInput) {
            console.warn("Не знайдено необхідних елементів для роботи з повзунком.");
            return;
        }
        let minValue = parseInt(minInput.value);
        let maxValue = parseInt(maxInput.value);
        const minLimit = 129;
        const maxLimit = 3e3;
        const thumbWidth = minThumb.offsetWidth;
        function updateThumbPosition(thumb, value) {
            const percentage = (value - minLimit) / (maxLimit - minLimit) * 100;
            thumb.style.left = `calc(${percentage}% - ${thumbWidth / 2}px)`;
        }
        function updateTrack() {
            const minPercentage = (minValue - minLimit) / (maxLimit - minLimit) * 100;
            const maxPercentage = (maxValue - minLimit) / (maxLimit - minLimit) * 100;
            track.style.background = `linear-gradient(to right, #e6e6e6 ${minPercentage}%, orange ${minPercentage}%, orange ${maxPercentage}%, #e6e6e6 ${maxPercentage}%)`;
        }
        function validateInput(input) {
            input.value = input.value.replace(/[^0-9]/g, "");
        }
        function syncInputToSlider() {
            minValue = parseInt(minInput.value) || minLimit;
            maxValue = parseInt(maxInput.value) || maxLimit;
            updateThumbPosition(minThumb, minValue);
            updateThumbPosition(maxThumb, maxValue);
            updateTrack();
        }
        minInput.addEventListener("input", (function() {
            validateInput(this);
            if (parseInt(this.value) >= minLimit && parseInt(this.value) < maxValue) {
                minValue = parseInt(this.value);
                syncInputToSlider();
            }
        }));
        maxInput.addEventListener("input", (function() {
            validateInput(this);
            if (parseInt(this.value) <= maxLimit && parseInt(this.value) > minValue) {
                maxValue = parseInt(this.value);
                syncInputToSlider();
            }
        }));
        function handleDrag(thumb, isMin) {
            function onMove(event) {
                const rect = track.getBoundingClientRect();
                const clientX = event.type.includes("touch") ? event.touches[0].clientX : event.clientX;
                const offsetX = clientX - rect.left;
                const percentage = Math.min(Math.max(offsetX / rect.width, 0), 1);
                const value = Math.round(minLimit + percentage * (maxLimit - minLimit));
                if (isMin) {
                    minValue = Math.min(value, maxValue - 1);
                    minInput.value = minValue;
                } else {
                    maxValue = Math.max(value, minValue + 1);
                    maxInput.value = maxValue;
                }
                updateThumbPosition(thumb, isMin ? minValue : maxValue);
                updateTrack();
            }
            function onEnd() {
                document.removeEventListener("mousemove", onMove);
                document.removeEventListener("mouseup", onEnd);
                document.removeEventListener("touchmove", onMove);
                document.removeEventListener("touchend", onEnd);
                thumb.style.cursor = "grab";
            }
            thumb.style.cursor = "grabbing";
            document.addEventListener("mousemove", onMove);
            document.addEventListener("mouseup", onEnd);
            document.addEventListener("touchmove", onMove);
            document.addEventListener("touchend", onEnd);
        }
        minThumb.addEventListener("mousedown", (() => handleDrag(minThumb, true)));
        maxThumb.addEventListener("mousedown", (() => handleDrag(maxThumb, false)));
        minThumb.addEventListener("touchstart", (() => handleDrag(minThumb, true)));
        maxThumb.addEventListener("touchstart", (() => handleDrag(maxThumb, false)));
        updateThumbPosition(minThumb, minValue);
        updateThumbPosition(maxThumb, maxValue);
        updateTrack();
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const tabs = document.querySelectorAll(".account__tab");
        const forms = document.querySelectorAll(".account__form");
        if (tabs.length > 0 && forms.length > 0) {
            function activateTab(tabName) {
                tabs.forEach((t => t.classList.remove("account__tab--active")));
                forms.forEach((f => f.classList.remove("account__form--active")));
                if (tabName === "forgot") {
                    const loginTab = document.querySelector('.account__tab[data-tab="login"]');
                    if (loginTab) loginTab.classList.add("account__tab--active");
                } else {
                    const tabToActivate = document.querySelector(`.account__tab[data-tab="${tabName}"]`);
                    if (tabToActivate) tabToActivate.classList.add("account__tab--active");
                }
                const formToActivate = document.getElementById(tabName);
                if (formToActivate) formToActivate.classList.add("account__form--active");
            }
            tabs.forEach((tab => {
                tab.addEventListener("click", (() => activateTab(tab.dataset.tab)));
            }));
            if (forgotLink) forgotLink.addEventListener("click", (() => activateTab("forgot")));
        }
        document.querySelectorAll(".account__form-password").forEach((function(passwordWrapper) {
            const passwordInput = passwordWrapper.querySelector("input");
            const hideIcon = passwordWrapper.querySelector(".form-hide");
            const showIcon = passwordWrapper.querySelector(".form-show");
            if (passwordInput && hideIcon && showIcon) {
                function togglePassword() {
                    if (passwordInput.type === "password") {
                        passwordInput.type = "text";
                        hideIcon.classList.remove("active");
                        showIcon.classList.add("active");
                    } else {
                        passwordInput.type = "password";
                        hideIcon.classList.add("active");
                        showIcon.classList.remove("active");
                    }
                }
                hideIcon.addEventListener("click", togglePassword);
                showIcon.addEventListener("click", togglePassword);
            }
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const tabs = document.querySelectorAll(".account__tab");
        const forms = document.querySelectorAll(".account__form");
        let activeTab = sessionStorage.getItem("activeTab") || "login";
        function switchTab(tabName) {
            tabs.forEach((tab => tab.classList.toggle("account__tab--active", tab.dataset.tab === tabName)));
            forms.forEach((form => form.classList.toggle("account__form--active", form.id === tabName)));
            sessionStorage.setItem("activeTab", tabName);
        }
        switchTab(activeTab);
        tabs.forEach((tab => {
            tab.addEventListener("click", (function() {
                switchTab(this.dataset.tab);
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        var phoneInput = document.getElementById("phone");
        if (typeof IMask !== "undefined") {
            var maskOptions = {
                mask: "+38(000) 000-00-00"
            };
            IMask(phoneInput, maskOptions);
        } else console.warn("IMask is not defined, mask will not be applied.");
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        document.querySelectorAll(".custom-select").forEach((select => {
            const selectedOption = select.querySelector(".selected-option");
            const options = select.querySelector(".select-options");
            select.addEventListener("click", (e => {
                e.stopPropagation();
                document.querySelectorAll(".custom-select").forEach((otherSelect => {
                    if (otherSelect !== select) otherSelect.classList.remove("open");
                }));
                select.classList.toggle("open");
            }));
            options.querySelectorAll(".option").forEach((option => {
                option.addEventListener("click", (() => {
                    selectedOption.textContent = option.textContent;
                    select.classList.remove("open");
                }));
            }));
        }));
        document.addEventListener("click", (() => {
            document.querySelectorAll(".custom-select").forEach((select => {
                select.classList.remove("open");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const lightbox = document.getElementById("videoLightboxMain");
        const lightboxInner = document.querySelector(".video-lightboxMain__inner");
        const closeBtn = document.querySelector(".video-lightboxMain__close");
        const openBtn = document.getElementById("openBtn");
        const body = document.body;
        if (!lightbox || !lightboxInner || !closeBtn || !openBtn) return;
        openBtn.addEventListener("click", (function(event) {
            event.preventDefault();
            const block = this.closest(".slider__right");
            const videoId = block ? block.dataset.videoId : null;
            if (!videoId) return;
            const iframe = document.createElement("iframe");
            iframe.setAttribute("src", `https://www.youtube.com/embed/${videoId}?autoplay=1`);
            iframe.setAttribute("frameborder", "0");
            iframe.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture");
            iframe.setAttribute("allowfullscreen", "true");
            lightboxInner.innerHTML = "";
            lightboxInner.appendChild(iframe);
            lightbox.style.display = "flex";
            body.style.overflow = "hidden";
        }));
        function closeLightbox() {
            lightbox.style.display = "none";
            lightboxInner.innerHTML = "";
            body.style.overflow = "";
        }
        closeBtn.addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", (event => {
            if (event.target === lightbox) closeLightbox();
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const galleryItems = document.querySelectorAll(".gallery-item");
        const lightbox = document.getElementById("lightbox-gallery");
        const lightboxImage = document.getElementById("lightbox-image");
        const closeLightbox = document.getElementById("close-lightbox");
        const prevLightbox = document.getElementById("prev-lightbox");
        const nextLightbox = document.getElementById("next-lightbox");
        if (!lightbox || !lightboxImage || !closeLightbox || !prevLightbox || !nextLightbox || galleryItems.length === 0) return;
        let currentIndex = 0;
        function toggleBodyScroll(disable) {
            document.body.style.overflow = disable ? "hidden" : "";
        }
        function openLightbox(index) {
            lightbox.style.display = "flex";
            lightboxImage.src = galleryItems[index].src;
            lightboxImage.style.opacity = 0;
            setTimeout((() => {
                lightboxImage.style.opacity = 1;
            }), 50);
            currentIndex = index;
            toggleBodyScroll(true);
        }
        galleryItems.forEach(((item, index) => {
            item.addEventListener("click", (() => openLightbox(index)));
        }));
        function closeGallery() {
            lightbox.style.display = "none";
            toggleBodyScroll(false);
        }
        closeLightbox.addEventListener("click", closeGallery);
        lightbox.addEventListener("click", (e => {
            if (e.target === lightbox) closeGallery();
        }));
        function changeImage(direction) {
            currentIndex = (currentIndex + direction + galleryItems.length) % galleryItems.length;
            lightboxImage.style.opacity = 0;
            setTimeout((() => {
                lightboxImage.src = galleryItems[currentIndex].src;
                lightboxImage.style.opacity = 1;
            }), 50);
        }
        prevLightbox.addEventListener("click", (e => {
            e.stopPropagation();
            changeImage(-1);
        }));
        nextLightbox.addEventListener("click", (e => {
            e.stopPropagation();
            changeImage(1);
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const lightbox = document.getElementById("videoLightbox");
        const lightboxInner = document.querySelector(".video-lightbox__inner");
        const closeBtn = document.querySelector(".video-lightbox__close");
        const body = document.body;
        if (!lightbox || !lightboxInner || !closeBtn) return;
        document.querySelectorAll(".video-gallery__design").forEach((link => {
            link.addEventListener("click", (function(event) {
                event.preventDefault();
                const block = this.closest(".video-gallery__block");
                const videoId = block ? block.dataset.videoId : null;
                if (!videoId) return;
                const iframe = document.createElement("iframe");
                iframe.setAttribute("src", `https://www.youtube.com/embed/${videoId}?autoplay=1`);
                iframe.setAttribute("frameborder", "0");
                iframe.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture");
                iframe.setAttribute("allowfullscreen", "true");
                lightboxInner.innerHTML = "";
                lightboxInner.appendChild(iframe);
                lightbox.style.display = "flex";
                body.style.overflow = "hidden";
            }));
        }));
        function closeLightbox() {
            lightbox.style.display = "none";
            lightboxInner.innerHTML = "";
            body.style.overflow = "";
        }
        closeBtn.addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", (event => {
            if (event.target === lightbox) closeLightbox();
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const lightbox = document.getElementById("videoLightbox");
        const lightboxInner = document.querySelector(".video-lightbox__inner");
        const closeBtn = document.querySelector(".video-lightbox__close");
        const body = document.body;
        if (!lightbox || !lightboxInner || !closeBtn) return;
        document.querySelectorAll(".tell__decor").forEach((videoLink => {
            videoLink.addEventListener("click", (function(event) {
                event.preventDefault();
                const videoId = this.dataset.videoId;
                if (!videoId) return;
                const iframe = document.createElement("iframe");
                iframe.setAttribute("src", `https://www.youtube.com/embed/${videoId}?autoplay=1`);
                iframe.setAttribute("frameborder", "0");
                iframe.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture");
                iframe.setAttribute("allowfullscreen", "true");
                lightboxInner.innerHTML = "";
                lightboxInner.appendChild(iframe);
                lightbox.style.display = "flex";
                body.style.overflow = "hidden";
            }));
        }));
        function closeLightbox() {
            lightbox.style.display = "none";
            lightboxInner.innerHTML = "";
            body.style.overflow = "";
        }
        closeBtn.addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", (event => {
            if (event.target === lightbox) closeLightbox();
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const activeReview = document.querySelector(".reviews__block-active");
        const sidebarReviews = document.querySelectorAll(".reviews__item");
        if (!activeReview) return;
        const prevBtn = activeReview.querySelector(".reviews__gallery-prev");
        const nextBtn = activeReview.querySelector(".reviews__gallery-next");
        const paginationDots = activeReview.querySelectorAll(".pagination-dot");
        if (!prevBtn || !nextBtn || paginationDots.length === 0) return;
        let currentIndex = 0;
        sidebarReviews.forEach((item => {
            item.addEventListener("click", (function() {
                const name = item.querySelector(".reviews__name")?.textContent || "";
                const rating = item.querySelector(".rating")?.innerHTML || "";
                const city = item.querySelector(".city")?.textContent || "";
                const date = item.querySelector(".data")?.textContent || "";
                const description = item.querySelector(".reviews__descript p")?.textContent || "";
                const images = item.querySelectorAll(".reviews__img img");
                activeReview.querySelector(".reviews__name").textContent = name;
                activeReview.querySelector(".rating").innerHTML = rating;
                activeReview.querySelector(".city").textContent = city;
                activeReview.querySelector(".data").textContent = date;
                activeReview.querySelector(".reviews__descript p").textContent = description;
                const gallery = activeReview.querySelector(".reviews__gallery");
                gallery.style.display = "none";
                const activeImages = activeReview.querySelectorAll(".reviews__img img");
                activeImages.forEach(((img, index) => {
                    if (images[index]) {
                        img.src = images[index].src;
                        img.alt = images[index].alt;
                    }
                }));
                gallery.style.display = "block";
                currentIndex = 0;
                updateGallery();
            }));
        }));
        function updateGallery() {
            const images = activeReview.querySelectorAll(".reviews__img");
            images.forEach(((img, index) => {
                img.classList.toggle("active", index === currentIndex);
            }));
            paginationDots.forEach(((dot, index) => {
                dot.classList.toggle("active", index === currentIndex);
            }));
            if (currentIndex === 0) {
                prevBtn.classList.add("disabled");
                prevBtn.querySelector("img").src = "./img/svg/arrow-orange.svg";
                prevBtn.classList.remove("arrow-white", "bg-orange");
                prevBtn.classList.add("bg-white");
            } else {
                prevBtn.classList.remove("disabled");
                prevBtn.querySelector("img").src = "./img/svg/arrow-white.svg";
                prevBtn.classList.add("arrow-white", "bg-orange");
            }
            const imagesCount = images.length;
            if (currentIndex === imagesCount - 1) {
                nextBtn.classList.add("disabled");
                nextBtn.querySelector("img").src = "./img/svg/arrow-orange.svg";
                nextBtn.classList.remove("arrow-white", "bg-orange");
                nextBtn.classList.add("bg-white");
            } else {
                nextBtn.classList.remove("disabled");
                nextBtn.querySelector("img").src = "./img/svg/arrow-white.svg";
                nextBtn.classList.add("arrow-white", "bg-orange");
            }
        }
        prevBtn.addEventListener("click", (function() {
            if (currentIndex > 0) {
                currentIndex--;
                updateGallery();
            }
        }));
        nextBtn.addEventListener("click", (function() {
            const images = activeReview.querySelectorAll(".reviews__img");
            if (currentIndex < images.length - 1) {
                currentIndex++;
                updateGallery();
            }
        }));
        paginationDots.forEach(((dot, index) => {
            dot.addEventListener("click", (function() {
                currentIndex = index;
                updateGallery();
            }));
        }));
        updateGallery();
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const sidebarWrap = document.querySelector(".reviews__sidebar-wrap");
        const sidebar = document.querySelector(".reviews__sidebar");
        const nextButton = document.querySelector(".reviews__sidebar-next");
        const prevButton = document.querySelector(".reviews__sidebar-prev");
        if (!sidebarWrap || !sidebar || !nextButton || !prevButton) return;
        nextButton.addEventListener("click", (() => {
            sidebar.classList.add("active-scroll");
            nextButton.classList.add("hidden");
            prevButton.style.display = "flex";
            sidebarWrap.classList.add("hidden");
        }));
        prevButton.addEventListener("click", (() => {
            sidebar.classList.remove("active-scroll");
            nextButton.classList.remove("hidden");
            prevButton.style.display = "none";
            sidebarWrap.classList.remove("hidden");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const slides = document.querySelectorAll(".slide");
        const prevButton = document.getElementById("prev");
        const nextButton = document.getElementById("next");
        const pageIndicator = document.getElementById("page-indicator");
        const paginationLine = document.getElementById("pagination-line");
        const sliderContent = document.querySelector(".slider-content");
        if (!slides.length || !prevButton || !nextButton || !pageIndicator || !paginationLine || !sliderContent) return;
        let currentIndex = 0;
        let autoSlideInterval;
        function updateButtons() {
            if (currentIndex === 0) {
                prevButton.style.opacity = "0.5";
                prevButton.style.pointerEvents = "none";
            } else {
                prevButton.style.opacity = "1";
                prevButton.style.pointerEvents = "auto";
            }
            if (currentIndex === slides.length - 1) {
                nextButton.style.opacity = "0.5";
                nextButton.style.pointerEvents = "none";
            } else {
                nextButton.style.opacity = "1";
                nextButton.style.pointerEvents = "auto";
            }
        }
        function updateSlider() {
            const offset = -currentIndex * 100;
            sliderContent.style.transform = `translateX(${offset}%)`;
            pageIndicator.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
            const progress = (currentIndex + 1) / slides.length * 100;
            paginationLine.style.width = `${progress}%`;
            updateButtons();
        }
        function nextSlide() {
            if (currentIndex < slides.length - 1) {
                currentIndex++;
                updateSlider();
            }
        }
        function prevSlide() {
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            }
        }
        prevButton.addEventListener("click", (() => {
            prevSlide();
            resetAutoSlide();
        }));
        nextButton.addEventListener("click", (() => {
            nextSlide();
            resetAutoSlide();
        }));
        function startAutoSlide() {
            autoSlideInterval = setInterval((() => {
                if (currentIndex < slides.length - 1) nextSlide(); else clearInterval(autoSlideInterval);
            }), 1e4);
        }
        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }
        updateSlider();
        startAutoSlide();
    }));
    window["FLS"] = true;
})();