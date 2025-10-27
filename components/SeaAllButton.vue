<template>
  <NuxtLink to="/Excursion">
  <button
    class="flex mx-auto mt-8 text-[#7A7363] hover:text-[#fff] bg-[#fff] py-2 px-6 focus:outline-none hover:bg-[#7A7363] text-lg uppercase group"
  >
  {{ $t("SeeAllTours") }}<img
      src="/assets/Images/Arrow-brown.svg"
      alt=""
      class="h-5 pl-3 mt-1.5 group-hover:hidden"
    />
    <img
      src="/assets/Images/Arrow.svg"
      alt=""
      class="h-5 pl-3 mt-1.5 hidden group-hover:inline"
    />
  </button>
</NuxtLink>
</template>
