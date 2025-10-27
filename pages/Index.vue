<template>
  <!-- First Section -->
  <section
    class="bg-center container max-w-full p-80 bg-no-repeat bg-[url('@/assets/Images/Background.png')] bg-cover "
  >
    <div
      class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center"
    >
      <div class="flex flex-col text-center w-full mb-12 md:mb-0">
        <h1
          class="sm:text-6xl text-2xl font-extrabold title-font mb-2 text-white uppercase"
        >
          {{ $t("pamir_traveller") }}
        </h1>
        <SeaAllButton />
      </div>
    </div>
  </section>

  <!-- Second Section -->
  <div
    class="text-center text-5xl uppercase flex flex-col items-center text-[#7A7363] font-extrabold m-10 "
  >
    {{ $t("popular-tours") }}
  </div>

  <Card
          :imageSrc="image1" 
          :title="$t('tour1_title')" 
          :description="$t('tour1_description')"
          :offeredDaily="$t('offered_daily')"
          :duration="$t('duration_full_day')"
          price="80-100 €"
  />
  <hr class="mx-20" />
  <Card
          :imageSrc="image2" 
          :title="$t('tour2_title')" 
          :description="$t('tour2_description')"
          :offeredDaily="$t('offered_daily')"
          :duration="$t('duration_half_day')"
          price="80-100 €"
  />
  <hr class="mx-20" />
  <Card
          :imageSrc="image3" 
          :title="$t('tour3_title')" 
          :description="$t('tour3_description')"
          :offeredDaily="$t('offered_daily')"
          :duration="$t('duration_full_day')"
          price="80-100 €"
  />
  <hr class="mx-20" />
  <Card
          :imageSrc="image4" 
          :title="$t('tour4_title')" 
          :description="$t('tour4_description')"
          :offeredDaily="$t('offered_daily')"
          :duration="$t('duration_full_day')"
          price="80-100 €"
  />
  <hr class="mx-20" />
  <Card
          :imageSrc="image5" 
          :title="$t('tour5_title')" 
          :description="$t('tour5_description')"
          :offeredDaily="$t('offered_daily')"
          :duration="$t('duration_half_day')"
          price="80-100 €"
  />
  <hr class="mx-20" />

  <!-- Third Section -->
  <NuxtLink to="/Excursion">
    <div
      class="text-center text-3xl uppercase flex justify-center items-center font-extrabold bg-[#E8E6E6] border-[#7A7363] text-[#7A7363] hover:bg-[#7A7363] hover:text-white group h-20"
    >
      <h1>{{ $t("see_all_tours") }}</h1>
      <img
        src="/assets/Images/Arrow-brown.svg"
        alt=""
        class="h-7 pl-3 mt-1.5 group-hover:hidden"
      />
      <img
        src="/assets/Images/Arrow.svg"
        alt=""
        class="h-7 pl-3 mt-1.5 hidden group-hover:inline"
      />
    </div>
  </NuxtLink>

  <!-- Carousel -->
  <Gallery-Id/>

  <!-- MapAndContact -->
  <MapAndContact/>
</template>

<script>
import Card from '@/components/Card.vue'
import Image1 from '@/assets/Images/tour-image1.png'
import Image2 from '@/assets/Images/tour-image2.png'
import Image3 from '@/assets/Images/tour-image3.png'
import Image4 from '@/assets/Images/tour-image4.png'
import Image5 from '@/assets/Images/tour-image5.png'
import Image6 from '@/assets/Images/pamir-mountains.jpg'
import Image7 from '@/assets/Images/pamir-mountains.jpg'
import Image8 from '@/assets/Images/pamir-mountains.jpg'


export default {
  components: {
    Card
  },
  data() {
    return {
      image1: Image1,
      image2: Image2,
      image3: Image3,
      image4: Image4,
      image5: Image5,
      image6: Image6,
      image7: Image7,
      image8: Image8
    }
  },
  methods: {
    linkClasses(path) {
      const baseClasses =
        "w-full px-4 py-4 font-bold uppercase transition-colors duration-300 ease-in-out text-center";
      if (this.$route.path === path) {
        return `${baseClasses} hover:bg-[#7A7363] text-white`;
      } else {
        return `${baseClasses} text-black bg-[#7A7363] text-white`;
      }
    },
  },
};
</script>

<style scoped>
h1 {
  font-family: "FarAwayGalaxy", sans-serif;
}
</style>
