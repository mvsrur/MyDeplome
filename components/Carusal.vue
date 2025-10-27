<template>
  <section class="text-gray-600 body-font relative">
    <div id="custom-controls-gallery" class="relative w-full">
      <!-- Carousel wrapper -->
      <div class="swiper-container relative h-56 overflow-hidden rounded-lg md:h-96">
        <!-- Additional required wrapper -->
        <div class="swiper-wrapper">
          <!-- Slides -->
          <div class="swiper-slide">
            <img
              src="/assets/Images/aue-im-madyanskaya-tal.jpg"
              class="block w-full h-auto object-cover"
              alt=""
            />
          </div>
          <div class="swiper-slide">
            <img
              src="/assets/Images/ausblick-vom-zimmer-strassense.jpg"
              class="block w-full h-auto object-cover"
              alt=""
            />
          </div>
          <div class="swiper-slide">
            <img
              src="/assets/Images/breitboden-vereisung.jpg"
              class="block w-full h-auto object-cover"
              alt=""
            />
          </div>
          <div class="swiper-slide">
            <img
              src="/assets/Images/caption.jpg"
              class="block w-full h-auto object-cover"
              alt=""
            />
          </div>
          <div class="swiper-slide">
            <img
              src="/assets/Images/caption1.jpg"
              class="block w-full h-auto object-cover"
              alt=""
            />
          </div>
        </div>
        <!-- Navigation buttons -->
        <div class="flex justify-center items-center pt-4">
          <button
            type="button"
            class="flex justify-center items-center me-4 h-full cursor-pointer group focus:outline-none swiper-button-prev"
          >
            <span
              class="text-gray-400 hover:text-gray-900 dark:hover:text-white group-focus:text-gray-900 dark:group-focus:text-white"
            >
              <svg
                class="rtl:rotate-180 w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 5H1m0 0 4 4M1 5l4-4"
                />
              </svg>
              <span class="sr-only">Previous</span>
            </span>
          </button>
          <button
            type="button"
            class="flex justify-center items-center h-full cursor-pointer group focus:outline-none swiper-button-next"
          >
            <span
              class="text-gray-400 hover:text-gray-900 dark:hover:text-white group-focus:text-gray-900 dark:group-focus:text-white"
            >
              <svg
                class="rtl:rotate-180 w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
              <span class="sr-only">Next</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/swiper-bundle.min.css';

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
};
</script>

<style>
html,
body,
#app {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>
