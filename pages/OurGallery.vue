<template>
  <div>
    <NuxtLink to="/Service-Gallery">
      <img src="/assets/Images/back-icon.svg" class="h-6 mt-10 mr-20  " alt="">
    </NuxtLink>
    <h1
      class="uppercase ml-60 mt-8 sm:text-6xl text-2xl font-bold title-font mb-2 text-[#7A7363]"
    >
    {{ $t("our-gallery") }}
    </h1>
  </div>
  <div class="grid grid-cols-4 md:grid-cols-3 gap-8 mx-60 mt-10 mb-14">
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/tipical-yurt.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/Photo-11.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/Photo-19.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/view-from-tent.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/caption4.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/Murghab_District.webp"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/015.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/murgab-bull.jpeg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/murgab-monumebts1.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/murgab-road.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/murgab-road2.jpg"
        alt=""
      />
    </div>
    <div>
      <img
        class="h-60 w-96 rounded-md blur-sm hover:blur-none transition-all duration-300"
        src="../assets/Images/murgab-school.jpg"
        alt=""
      />
    </div>
  </div>

  <!-- MapAndContact -->
  <MapAndContact />
</template>

<style scoped>
img {
  width: 500px;
}
</style>
