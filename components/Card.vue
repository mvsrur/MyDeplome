<template>
  <div class="flex items-center bg-white shadow-md p-14 mr-16 ml-16">
    <img
      :src="imageSrc"
      alt="Card Image"
      class="w-52 h-44 object-cover max-w-lg transition-all duration-300 rounded-lg cursor-pointer filter "
    />
    <div class="flex-1 ml-7">
      <h3 class="text-xl text-[#7A7363] font-bold">{{ title }}</h3>
      <p class="text-gray-600 text-sm mt-1 description">{{ description }}</p>
      <div class="flex items-center text-gray-500 text-sm mt-2">
        <div class="flex items-center mr-10">
          <img
            :src="offeredDailyIcon"
            alt="Offered Daily Icon"
            class="w-auto h-6 rounded object-cover mr-2"
          />
          <span>{{ offeredDaily }}</span>
        </div>
        <div class="flex items-center mr-10">
          <img
            :src="durationIcon"
            alt="Duration Icon"
            class="w-auto h-6 rounded object-cover mr-2"
          />
          <span>{{ duration }} </span>
        </div>
        <div class="flex items-center mr-10">
          <img
            :src="priceIcon"
            alt="Price Icon"
            class="w-auto h-6 rounded object-cover mr-2"
          />
          <span>{{ price }}</span>
        </div>
      </div>
    </div>
    <div class="flex flex-col items-center ml-2">
      <NuxtLink to="/Service-Gallery"
        ><button
          class="mb-2 px-4 py-2 border border-[#7A7363] text-[#7A7363] hover:bg-[#7A7363] hover:text-white"
        >
          {{ $t("read-more") }}
        </button></NuxtLink
      >
      <NuxtLink to="/SignIn"
        ><button
          class="px-4 py-2 bg-[#7A7363] text-white hover:bg-gray-100 hover:text-[#54492d]"
        >
          {{ $t("book-now") }}
        </button></NuxtLink
      >
    </div>
  </div>
</template>

<script>
import OfferedDailyIcon from "@/assets/Images/Vector.png";
import DurationIcon from "@/assets/Images/Vector-time.png";
import PriceIcon from "@/assets/Images/Vector-money.png";

export default {
  name: "Card",
  props: {
    imageSrc: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    offeredDaily: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      offeredDailyIcon: OfferedDailyIcon,
      durationIcon: DurationIcon,
      priceIcon: PriceIcon,
    };
  },
};
</script>

<style scoped>
.description{
  width:900px
}
</style>
