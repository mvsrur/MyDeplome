<script>
import Card from '@/components/Card.vue'
import Image1 from '@/assets/Images/car-rent.jpg'
import Image2 from '@/assets/Images/car-rent2.jpg'
import Image3 from '@/assets/Images/Geast-host1.jpg'
import Image4 from '@/assets/Images/murgab255.png'
import Image5 from '@/assets/Images/speisesaal.jpg'
import Image6 from '@/assets/Images/ausblick.jpg'
import Image7 from '@/assets/Images/hotel2.jpeg'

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
      image7: Image7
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
};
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
        :title="$t('half_day_safari_akamas_excursion')" 
        :description="$t('half_day_safari_akamas_description_excursion')"
        :offeredDaily="$t('offered_daily_excursion')"
        :duration="$t('duration_half_day')"
        price="50-70 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image2" 
        :title="$t('full_day_jungle_safari')" 
        :description="$t('full_day_jungle_safari_description')"
        :offeredDaily="$t('offered_daily2_excursion')"
        :duration="$t('duration_full_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image3" 
        :title="$t('desert_explorer_safari')" 
        :description="$t('desert_explorer_safari_description')"
        :offeredDaily="$t('offered_daily2_excursion')"
        :duration="$t('duration_half_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image4" 
        :title="$t('mountain_adventure_safari')" 
        :description="$t('mountain_adventure_safari_description')"
        :offeredDaily="$t('offered_daily2_excursion')"
        :duration="$t('duration_full_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image5" 
        :title="$t('coastal_safari')" 
        :description="$t('coastal_safari_description')"
        :offeredDaily="$t('offered_daily2_excursion')"
        :duration="$t('duration_half_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image6" 
        :title="$t('coastal_safari')" 
        :description="$t('coastal_safari_description')"
        :offeredDaily="$t('offered_daily2_excursion')"
        :duration="$t('duration_full_day')"
        price="80-100 €"
      />
      <hr class="mx-20" />
      <Card
        :imageSrc="image7" 
        :title="$t('coastal_safari')" 
        :description="$t('coastal_safari_description')"
        :offeredDaily="$t('offered_daily2_excursion')"
        :duration="$t('duration_half_day')"
        price="80-100 €"
      />
    </div>
  </section>

  <!-- MapAndContacts -->
  <MapAndContact />
</template>

<style scoped>
.container {
  max-width: 1950px;
}
</style>
