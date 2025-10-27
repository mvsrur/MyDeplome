<script>
import Card from '@/components/Card.vue'
import Image1 from '@/assets/Images/murmel.jpg'
import Image2 from '@/assets/Images/murghab-fluss.jpg' 
import Image3 from '@/assets/Images/peak-lenin.jpg' 
import Image4 from '@/assets/Images/lovely-dog.jpg' 
import Image5 from '@/assets/Images/pamir-mountains.jpg' 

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
      image5: Image5
    }
  },
  methods: {
    linkClasses(path) {
      const baseClasses = 'w-full py-5 font-bold uppercase transition-colors duration-300 ease-in-out text-center';
      if (this.$route.path === path) {
        return `${baseClasses} bg-[#7A7363] text-white`;
      } else {
        return `${baseClasses} bg-gray-100 text-[#7A7363] hover:bg-[#7A7363] hover:text-white`;
      }
    }
  }
}
</script>

<template>
  <!-- Excursion -->
  <section class="text-gray-600 body-font relative">
    <div class="container mx-auto flex justify-center items-center">
      <nuxt-link
        to="/Excursion"
        :class="linkClasses('/Excursion')"
        exact
      >
        {{ $t("excursion") }}
      </nuxt-link>
      <nuxt-link
        to="/Rent"
        :class="linkClasses('/Rent')"
        exact
      >
        {{ $t("rental-vehicles") }}
      </nuxt-link>
    </div>
  </section>

  <!-- Excursion Cards -->
  <section class="text-[#7A7363] body-font relative">
    <div class="container mx-auto">
      <Card
        :imageSrc="image1" 
        :title="$t('half_day_safari_akamas')" 
        :description="$t('half_day_safari_akamas_description')"
        :offeredDaily="$t('offered_daily1')"
        :duration="$t('duration_full_day')"
        price="50-70 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image2" 
        :title="$t('full_day_safari')" 
        :description="$t('full_day_safari_description')"
        :offeredDaily="$t('offered_daily2')"
        :duration="$t('duration_half_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image3" 
        :title="$t('full_day_safari2')" 
        :description="$t('full_day_safari_description2')"
        :offeredDaily="$t('offered_daily2')"
        :duration="$t('duration_full_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image4" 
        :title="$t('full_day_safari3')" 
        :description="$t('full_day_safari_description3')"
        :offeredDaily="$t('offered_daily2')"
        :duration="$t('duration_half_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image5" 
        :title="$t('full_day_safari4')" 
        :description="$t('full_day_safari_description4')"
        :offeredDaily="$t('offered_daily2')"
        :duration="$t('duration_full_day')"
        price="80-100 €"
      />
    </div>
  </section>

  <!-- MapAndContact -->
  <MapAndContact/>
</template>

<style scoped>
.container {
  max-width: 1950px;
}
</style>
