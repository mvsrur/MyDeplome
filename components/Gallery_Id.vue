<template>
    <div id="custom-controls-gallery" class="relative w-full mb-5 mt-10" data-carousel="slide">
      <div class="relative h-56 overflow-hidden rounded-lg md:h-96">
        <!-- Item 1 -->
        <transition name="carousel" mode="out-in">
          <div v-if="activeIndex === 0" class="absolute inset-0 transition-all duration-700 ease-in-out">
            <img
              src="/assets/Images/alles-schon.jpg"
              class="block w-[1550px] h-full object-contain mx-auto"
              alt=""
            />
          </div>
        </transition>
        <transition name="carousel" mode="out-in">
          <div v-if="activeIndex === 1" class="absolute inset-0 transition-all duration-700 ease-in-out">
            <img
              src="/assets/Images/aue-im-madyanskaya-tal.jpg"
              class="block w-[1550px] h-full object-contain mx-auto"
              alt=""
            />
          </div>
        </transition>
        <transition name="carousel" mode="out-in">
          <div v-if="activeIndex === 2" class="absolute inset-0 transition-all duration-700 ease-in-out">
            <img
              src="/assets/Images/ausblick.jpg"
              class="block w-[1550px] h-full object-contain mx-auto"
              alt=""
            />
          </div>
        </transition>
        <transition name="carousel" mode="out-in">
          <div v-if="activeIndex === 3" class="absolute inset-0 transition-all duration-700 ease-in-out">
            <img
              src="/assets/Images/breitboden-vereisung.jpg"
              class="block w-[1550px] h-full object-contain mx-auto"
              alt=""
            />
          </div>
        </transition>
        <transition name="carousel" mode="out-in">
          <div v-if="activeIndex === 4" class="absolute inset-0 transition-all duration-700 ease-in-out">
            <img
              src="/assets/Images/caption.jpg"
              class="block w-[1550px] h-full object-contain mx-auto"
              alt=""
            />
          </div>
        </transition>
      </div>
      <div class="flex justify-center items-center pt-4">
        <button
          type="button"
          class="flex justify-center items-center me-4 h-full cursor-pointer group focus:outline-none"
          @click="prev"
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
          class="flex justify-center items-center h-full cursor-pointer group focus:outline-none"
          @click="next"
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
</template>

<script>
export default {
  data() {
    return {
      activeIndex: 0,
    };
  },
  methods: {
    next() {
      this.activeIndex = (this.activeIndex + 1) % 5;
    },
    prev() {
      this.activeIndex = (this.activeIndex - 1 + 5) % 5;
    },
  },
};
</script>

<style scoped>
.carousel-enter-active, .carousel-leave-active {
  transition: opacity 0.7s;
}
.carousel-enter, 
.carousel-leave-to {
  opacity: 0;
}
</style>
